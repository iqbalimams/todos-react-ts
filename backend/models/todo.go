package models

import "time"

type Todo struct {
	ID          int       `json:"id"`
	Task        string    `json:"task"`
	IsCompleted bool      `json:"isCompleted"`
	ListID      int       `json:"listId"`
	CreatedAt   time.Time `json:"created_at"`
}
