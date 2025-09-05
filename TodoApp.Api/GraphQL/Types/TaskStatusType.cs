using HotChocolate.Types;
using TodoApp.Core.Entities;

namespace TodoApp.Api.GraphQL.Types
{
    public class TaskStatusType : EnumType<TodoApp.Core.Entities.TaskStatus>
    {
        protected override void Configure(IEnumTypeDescriptor<TodoApp.Core.Entities.TaskStatus> descriptor)
        {
            descriptor.Description("Represents the status of a task");
            
            descriptor.Value(TodoApp.Core.Entities.TaskStatus.Pending)
                .Description("Task is pending completion");
                
            descriptor.Value(TodoApp.Core.Entities.TaskStatus.Completed)
                .Description("Task has been completed");
        }
    }
}
