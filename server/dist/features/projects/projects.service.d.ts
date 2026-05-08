export declare const getAllProjects: (userId: string, role: string) => Promise<({
    createdBy: {
        id: string;
        email: string;
        name: string;
    };
    tasks: {
        id: string;
        status: import(".prisma/client").$Enums.TaskStatus;
    }[];
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    title: string;
    description: string | null;
    createdById: string;
})[]>;
export declare const getProjectById: (id: string) => Promise<({
    createdBy: {
        id: string;
        email: string;
        name: string;
    };
    tasks: ({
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
    })[];
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    title: string;
    description: string | null;
    createdById: string;
}) | null>;
export declare const createProject: (title: string, description: string | undefined, createdById: string) => Promise<{
    createdBy: {
        id: string;
        email: string;
        name: string;
    };
    tasks: {
        id: string;
        status: import(".prisma/client").$Enums.TaskStatus;
    }[];
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    title: string;
    description: string | null;
    createdById: string;
}>;
export declare const updateProject: (id: string, data: {
    title?: string;
    description?: string;
}) => Promise<{
    createdBy: {
        id: string;
        email: string;
        name: string;
    };
    tasks: {
        id: string;
        status: import(".prisma/client").$Enums.TaskStatus;
    }[];
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    title: string;
    description: string | null;
    createdById: string;
}>;
export declare const deleteProject: (id: string) => Promise<{
    id: string;
    createdAt: Date;
    updatedAt: Date;
    title: string;
    description: string | null;
    createdById: string;
}>;
//# sourceMappingURL=projects.service.d.ts.map