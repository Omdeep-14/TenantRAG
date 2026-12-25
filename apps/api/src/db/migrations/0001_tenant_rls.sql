
-- =====================================================
-- ENABLE ROW LEVEL SECURITY
-- =====================================================

ALTER TABLE tenants ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
ALTER TABLE tenants FORCE ROW LEVEL SECURITY;
--> statement-breakpoint

ALTER TABLE memberships ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
ALTER TABLE memberships FORCE ROW LEVEL SECURITY;
--> statement-breakpoint

ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
ALTER TABLE documents FORCE ROW LEVEL SECURITY;
--> statement-breakpoint

ALTER TABLE document_chunks ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
ALTER TABLE document_chunks FORCE ROW LEVEL SECURITY;
--> statement-breakpoint


-- =====================================================
-- TENANTS POLICY
-- =====================================================

CREATE POLICY tenants_isolation_policy
ON tenants
FOR ALL
USING (
    id = NULLIF(current_setting('app.tenant_id', true), '')::uuid
)
WITH CHECK (
    id = NULLIF(current_setting('app.tenant_id', true), '')::uuid
);
--> statement-breakpoint


-- =====================================================
-- MEMBERSHIPS POLICY
-- =====================================================

CREATE POLICY memberships_isolation_policy
ON memberships
FOR ALL
USING (
    tenant_id = NULLIF(current_setting('app.tenant_id', true), '')::uuid
)
WITH CHECK (
    tenant_id = NULLIF(current_setting('app.tenant_id', true), '')::uuid
);
--> statement-breakpoint


-- =====================================================
-- DOCUMENTS POLICY
-- =====================================================

CREATE POLICY documents_isolation_policy
ON documents
FOR ALL
USING (
    tenant_id = NULLIF(current_setting('app.tenant_id', true), '')::uuid
)
WITH CHECK (
    tenant_id = NULLIF(current_setting('app.tenant_id', true), '')::uuid
);
--> statement-breakpoint


-- =====================================================
-- DOCUMENT CHUNKS POLICY
-- =====================================================

CREATE POLICY document_chunks_isolation_policy
ON document_chunks
FOR ALL
USING (
    tenant_id = NULLIF(current_setting('app.tenant_id', true), '')::uuid
)
WITH CHECK (
    tenant_id = NULLIF(current_setting('app.tenant_id', true), '')::uuid
);
