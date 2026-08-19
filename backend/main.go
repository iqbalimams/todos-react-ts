package main

import (
	"log"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/iqbalimams/todos-react-ts/backend/handlers"
	"github.com/iqbalimams/todos-react-ts/backend/internal/database"
	"github.com/joho/godotenv"
)

func main() {
	// Load env
	if err := godotenv.Load(); err != nil {
		log.Println("Peringatan: File .env tidak ditemukan, menggunakan environment variable bawaan")
	}

	// Koneksi ke Database
	database.ConnectDB()

	// Inisialisasi Gin Router
	r := gin.Default()

	// Middleware CORS
	r.Use(func(ctx *gin.Context) {
		ctx.Writer.Header().Set("Access-Control-Allow-Origin", "*")
		ctx.Writer.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS")
		ctx.Writer.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
		if ctx.Request.Method == "OPTIONS" {
			ctx.AbortWithStatus(204)
			return
		}
		ctx.Next()
	})

	// Setup Endpoint API
	api := r.Group("/api")
	{
		api.GET("/lists", handlers.GetLists)
		api.GET("/lists/:id", handlers.GetListByID)
		api.POST("/lists", handlers.CreateList)
		api.PATCH("/lists/:id", handlers.UpdateList)
		api.DELETE("/lists/:id", handlers.DeleteList)

		api.GET("/todos", handlers.GetTodos)
		api.POST("/todos", handlers.CreateTodo)
		api.PATCH("/todos/:id", handlers.UpdateTodo)
		api.DELETE("/todos/:id", handlers.DeleteTodo)
	}

	// Run Server
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}
	r.Run(":" + port)
}
