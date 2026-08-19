package handlers

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/iqbalimams/todos-react-ts/backend/internal/database"
	"github.com/iqbalimams/todos-react-ts/backend/models"
)

// GetTodosByList
func GetTodos(c *gin.Context) {
	listIDStr := c.Query("listId")

	var query string
	var args []interface{}

	if listIDStr != "" {
		query = "SELECT id, task, is_completed, list_id, created_at FROM todos WHERE list_id = $1 ORDER BY id DESC"
		args = append(args, listIDStr)
	} else {
		query = "SELECT id, task, is_completed, list_id, created_at FROM todos ORDER BY id DESC"
	}

	rows, err := database.DB.Query(query, args...)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	defer rows.Close()

	todos := []models.Todo{}
	for rows.Next() {
		var t models.Todo
		if err := rows.Scan(&t.ID, &t.Task, &t.IsCompleted, &t.ListID, &t.CreatedAt); err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}
		todos = append(todos, t)
	}

	if err := rows.Err(); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, todos)
}

// CreateTodo
func CreateTodo(c *gin.Context) {
	var input struct {
		Task   string `json:"task" binding:"required"`
		ListID int    `json:"listId" binding:"required"`
	}

	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	var newTodo models.Todo
	err := database.DB.QueryRow(
		"INSERT INTO todos (task, list_id) VALUES ($1, $2) RETURNING id, task, is_completed, list_id, created_at",
		input.Task, input.ListID,
	).Scan(&newTodo.ID, &newTodo.Task, &newTodo.IsCompleted, &newTodo.ListID, &newTodo.CreatedAt)

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusCreated, newTodo)
}

// UpdateTodoStatus
func UpdateTodo(c *gin.Context) {
	idStr := c.Param("id")
	id, err := strconv.Atoi(idStr)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "ID tidak valid"})
		return
	}

	var input struct {
		Task        *string `json:"task"`
		IsCompleted *bool   `json:"isCompleted"`
	}

	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// UpdateTask
	if input.Task != nil {
		_, err := database.DB.Exec("UPDATE todos SET task = $1 WHERE id = $2", *input.Task, id)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}
	}

	// UpdateIsCompleted
	if input.IsCompleted != nil {
		_, err := database.DB.Exec("UPDATE todos SET is_completed = $1 WHERE id = $2", *input.IsCompleted, id)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}
	}

	c.JSON(http.StatusOK, gin.H{"message": "Todo berhasil diperbarui"})
}

// DeleteList
func DeleteTodo(c *gin.Context) {
	idStr := c.Param("id")
	id, err := strconv.Atoi(idStr)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "ID tidak valid"})
		return
	}

	result, err := database.DB.Exec("DELETE FROM todos WHERE id = $1", id)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	rowsAffected, _ := result.RowsAffected()
	if rowsAffected == 0 {
		c.JSON(http.StatusNotFound, gin.H{"error": "Todo tidak ditemukan"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Todo berhasil dihapus"})
}
