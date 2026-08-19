package handlers

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/iqbalimams/todos-react-ts/backend/internal/database"
	"github.com/iqbalimams/todos-react-ts/backend/models"
)

// GetLists
func GetLists(c *gin.Context) {
	rows, err := database.DB.Query("SELECT id, title, created_at FROM lists ORDER BY id DESC")
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	defer rows.Close()

	lists := []models.List{}
	for rows.Next() {
		var l models.List
		if err := rows.Scan(&l.ID, &l.Title, &l.CreatedAt); err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}
		lists = append(lists, l)
	}

	if err := rows.Err(); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, lists)
}

// GetListByID
func GetListByID(c *gin.Context) {
	id := c.Param("id")
	var list struct {
		ID    int    `json:"id"`
		Title string `json:"title"`
	}

	err := database.DB.QueryRow("SELECT id, title FROM lists WHERE id = $1", id).Scan(&list.ID, &list.Title)
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "List tidak ditemukan"})
		return
	}

	c.JSON(http.StatusOK, list)
}

// CreateList
func CreateList(c *gin.Context) {
	var input struct {
		Title string `json:"title" binding:"required"`
	}

	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	var newList models.List
	err := database.DB.QueryRow(
		"INSERT INTO lists (title) VALUES ($1) RETURNING id, title, created_at",
		input.Title,
	).Scan(&newList.ID, &newList.Title, &newList.CreatedAt)

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, newList)
}

// Update List
func UpdateList(c *gin.Context) {
	idStr := c.Param("id")
	id, err := strconv.Atoi(idStr)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "ID tidak valid"})
		return
	}

	var input struct {
		Title string `json:"title" binding:"required"`
	}

	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	result, err := database.DB.Exec("UPDATE lists SET title = $1 WHERE id = $2", input.Title, id)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	rowsAffected, _ := result.RowsAffected()
	if rowsAffected == 0 {
		c.JSON(http.StatusNotFound, gin.H{"error": "List tidak ditemukan"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "List berhasil diperbarui"})
}

// DeleteList
func DeleteList(c *gin.Context) {
	idStr := c.Param("id")
	id, err := strconv.Atoi(idStr)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "ID tidak valid"})
		return
	}

	result, err := database.DB.Exec("DELETE FROM lists WHERE id = $1", id)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	rowsAffected, _ := result.RowsAffected()
	if rowsAffected == 0 {
		c.JSON(http.StatusNotFound, gin.H{"error": "List tidak ditemukan"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "List berhasil dihapus"})
}
