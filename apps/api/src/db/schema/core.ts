

//Enum


import { pgEnum,timestamp ,varchar, uuid,pgTable,unique,text,index,integer,jsonb,foreignKey,vector } from "drizzle-orm/pg-core";


export const tenantStatusEnum = pgEnum("tenant_status",[
    "active",
    "suspended"
])

export const membershipRoleEnum = pgEnum("membership_role",[
    "institution_admin",
    "teacher",
    "learner"
])

export const documentStatusEnum = pgEnum("document_status",[
    "uploaded",
    "processing",
    "ready",
    "failed"
])

//Tenants

export const tenants = pgTable("tenants",{
    id:uuid("id").defaultRandom().primaryKey(),
    name:varchar("name",{length:150}).notNull(),
    slug: varchar("slug",{length:100}).notNull(),
    status:tenantStatusEnum("status").notNull().default("active"),
    createdAt:timestamp("created_at",{withTimezone:true}).notNull().defaultNow(),
    updatedAt:timestamp("updated_at",{withTimezone:true}).notNull().defaultNow()

},
(table)=>[
    unique("tenants_slug_unique").on(table.slug),
])

//Users

export const users = pgTable("users",{
    id:uuid("id").defaultRandom().primaryKey(),
    fullName: varchar("full_name",{length:150}).notNull(),
    email:varchar("email",{length:255}).notNull().unique(),
    passwordHash:text("password_hash").notNull(),
    emailVerifiedAt: timestamp("email_verified_at",{
        withTimezone:true
    }),
    createdAt:timestamp("created_at",{withTimezone:true}).notNull().defaultNow(),
    updated_at:timestamp("updated_at",{
        withTimezone:true
    }).notNull().defaultNow()
})

//Membership
export const memberships = pgTable(
    "memberships",{
        id:uuid("id").defaultRandom().primaryKey(),
        tenantId:uuid("tenant_id").notNull().references(()=>tenants.id,{onDelete:"cascade"}),
        userId: uuid("user_id").notNull().references(()=>users.id,{onDelete:"cascade"}),
        role:membershipRoleEnum("role").notNull(),

        createdAT: timestamp("created_at",{withTimezone:true}).notNull().defaultNow(),
        updatedAT: timestamp("updated_at",{withTimezone:true}).notNull().defaultNow()

    },
    (table)=>[
        unique("membership_tenant_user_unique").on(
            table.tenantId,
            table.userId,
        ),
        
        index("membership_user_id_idx").on(table.userId)
    ]
   
)

//Documents
export const documents = pgTable(
    "documents",
    {
        id: uuid("id").defaultRandom().primaryKey(),

        tenantId: uuid("tenant_id").notNull(),

        uploadedBy: uuid("uploaded_by").notNull(),

        title: varchar("title", { length: 255 }).notNull(),

        originalFilename: varchar("original_filename", {
            length: 255,
        }).notNull(),

        storageKey: text("storage_key").notNull(),

        mimeType: varchar("mime_type", { length: 100 }).notNull(),

        fileSize: integer("file_size").notNull(),

        status: documentStatusEnum("status")
            .notNull()
            .default("uploaded"),

        metadata: jsonb("metadata")
            .$type<Record<string, unknown>>()
            .notNull()
            .default({}),

        createdAt: timestamp("created_at", {
            withTimezone: true,
        }).notNull().defaultNow(),

        updatedAt: timestamp("updated_at", {
            withTimezone: true,
        }).notNull().defaultNow(),
    },
    (table) => [
        unique("documents_tenant_id_id_unique").on(
            table.tenantId,
            table.id,
        ),

        foreignKey({
            name: "documents_uploader_membership_fk",
            columns: [table.tenantId, table.uploadedBy],
            foreignColumns: [
                memberships.tenantId,
                memberships.userId,
            ],
        }).onDelete("restrict"),

        index("documents_tenant_id_idx").on(table.tenantId),

        index("documents_tenant_status_idx").on(
            table.tenantId,
            table.status,
        ),
    ],
);

//chunks
export const documentChunks = pgTable(
    "document_chunks",
    {
        id: uuid("id").defaultRandom().primaryKey(),

        tenantId: uuid("tenant_id").notNull(),

        documentId: uuid("document_id").notNull(),

        chunkIndex: integer("chunk_index").notNull(),

        content: text("content").notNull(),

        pageNumber: integer("page_number"),

        tokenCount: integer("token_count"),

        embedding: vector("embedding", {
            dimensions: 384,
        }),

        metadata: jsonb("metadata")
            .$type<Record<string, unknown>>()
            .notNull()
            .default({}),

        createdAt: timestamp("created_at", {
            withTimezone: true,
        }).notNull().defaultNow(),
    },
    (table) => [
        foreignKey({
            name: "chunks_document_tenant_fk",
            columns: [table.tenantId, table.documentId],
            foreignColumns: [
                documents.tenantId,
                documents.id,
            ],
        }).onDelete("cascade"),

        unique("chunks_document_index_unique").on(
            table.documentId,
            table.chunkIndex,
        ),

        index("chunks_tenant_id_idx").on(table.tenantId),

        index("chunks_document_id_idx").on(table.documentId),
    ],
);