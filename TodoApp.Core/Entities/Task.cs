using System;

namespace TodoApp.Core.Entities
{
    public class Task
    {
        public Guid Id { get; set; }
        public string Title { get; set; }
        public string? Description { get; set; }
        public TaskStatus Status { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime? CompletedAt { get; set; }

        public Task(string title, string? description = null)
        {
            if (string.IsNullOrEmpty(title))
            {
                throw new ArgumentNullException(nameof(title), "Title cannot be null or empty");
            }
            
            Id = Guid.NewGuid();
            Title = title;
            Description = description;
            Status = TaskStatus.Pending;
            CreatedAt = DateTime.UtcNow;
        }

        public void Complete()
        {
            if (Status != TaskStatus.Completed)
            {
                Status = TaskStatus.Completed;
                CompletedAt = DateTime.UtcNow;
            }
        }

        public void SetPending()
        {
            if (Status != TaskStatus.Pending)
            {
                Status = TaskStatus.Pending;
                CompletedAt = null;
            }
        }
    }
} 