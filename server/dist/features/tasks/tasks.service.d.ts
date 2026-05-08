export declare const getAllTasks: (userId: string, role: string, filters?: {
    projectId?: string;
    status?: string;
    priority?: string;
}) => Promise<({
    project: {
        id: string;
        title: string;
    };
    assignedTo: {
        id: string;
        email: string;
        name: string;
    } | null;
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    title: string;
    description: string | null;
    status: import(".prisma/client").$Enums.TaskStatus;
    priority: import(".prisma/client").$Enums.Priority;
    dueDate: Date | null;
    assignedToId: string | null;
    projectId: string;
})[]>;
export declare const getTaskById: (id: string) => Promise<({
    project: {
        id: string;
        title: string;
    };
    assignedTo: {
        id: string;
        email: string;
        name: string;
    } | null;
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    title: string;
    description: string | null;
    status: import(".prisma/client").$Enums.TaskStatus;
    priority: import(".prisma/client").$Enums.Priority;
    dueDate: Date | null;
    assignedToId: string | null;
    projectId: string;
}) | null>;
export declare const createTask: (data: {
    title: string;
    description?: string;
    status?: "PENDING" | "IN_PROGRESS" | "COMPLETED";
    priority?: "LOW" | "MEDIUM" | "HIGH" | "URGENT";
    dueDate?: string;
    assignedToId?: string;
    projectId: string;
}) => Promise<{
    project: {
        id: string;
        title: string;
    };
    assignedTo: {
        id: string;
        email: string;
        name: string;
    } | null;
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    title: string;
    description: string | null;
    status: import(".prisma/client").$Enums.TaskStatus;
    priority: import(".prisma/client").$Enums.Priority;
    dueDate: Date | null;
    assignedToId: string | null;
    projectId: string;
}>;
export declare const updateTask: (id: string, data: any, userId: string, role: string) => Promise<{
    project: {
        id: string;
        title: string;
    };
    assignedTo: {
        id: string;
        email: string;
        name: string;
    } | null;
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    title: string;
    description: string | null;
    status: import(".prisma/client").$Enums.TaskStatus;
    priority: import(".prisma/client").$Enums.Priority;
    dueDate: Date | null;
    assignedToId: string | null;
    projectId: string;
}>;
export declare const deleteTask: (id: string) => Promise<{
    id: string;
    createdAt: Date;
    updatedAt: Date;
    title: string;
    description: string | null;
    status: import(".prisma/client").$Enums.TaskStatus;
    priority: import(".prisma/client").$Enums.Priority;
    dueDate: Date | null;
    assignedToId: string | null;
    projectId: string;
}>;
//# sourceMappingURL=tasks.service.d.ts.map