export declare const registerUser: (name: string, email: string, password: string, role?: "ADMIN" | "MEMBER") => Promise<{
    user: {
        id: string;
        email: string;
        name: string;
        role: import(".prisma/client").$Enums.Role;
        createdAt: Date;
    };
    token: string;
}>;
export declare const loginUser: (email: string, password: string) => Promise<{
    user: {
        id: string;
        name: string;
        email: string;
        role: import(".prisma/client").$Enums.Role;
        createdAt: Date;
    };
    token: string;
}>;
export declare const getCurrentUser: (userId: string) => Promise<{
    id: string;
    email: string;
    name: string;
    role: import(".prisma/client").$Enums.Role;
    createdAt: Date;
}>;
//# sourceMappingURL=auth.service.d.ts.map