export declare const getAllUsers: () => Promise<{
    id: string;
    email: string;
    name: string;
    role: import(".prisma/client").$Enums.Role;
    createdAt: Date;
    assignedTasks: {
        id: string;
        status: import(".prisma/client").$Enums.TaskStatus;
    }[];
}[]>;
export declare const getUserById: (id: string) => Promise<{
    id: string;
    email: string;
    name: string;
    role: import(".prisma/client").$Enums.Role;
    createdAt: Date;
    assignedTasks: ({
        project: {
            id: string;
            title: string;
        };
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
    })[];
} | null>;
export declare const updateUser: (id: string, data: {
    name?: string;
    role?: "ADMIN" | "MEMBER";
}) => Promise<{
    id: string;
    email: string;
    name: string;
    role: import(".prisma/client").$Enums.Role;
    createdAt: Date;
}>;
export declare const deleteUser: (id: string) => Promise<{
    id: string;
    email: string;
    name: string;
    password: string;
    role: import(".prisma/client").$Enums.Role;
    createdAt: Date;
    updatedAt: Date;
}>;
//# sourceMappingURL=users.service.d.ts.map