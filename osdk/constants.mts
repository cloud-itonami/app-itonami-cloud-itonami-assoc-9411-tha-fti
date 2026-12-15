export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-9411-tha-fti" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-94-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.thaftiassociationcompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc9411ThaFt" as const;
export const ONTOLOGY_DISPLAY_NAME = "FTI Industry Association Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Federation of Thai Industries (FTI) industry self-regulatory rule catalog, governing membership, compliance obligations, and citation provenance across ISIC 9411 business-association" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tha-fti-association-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IndustryAssociation": "entityId",
  "RegulatoryRule": "entityId",
  "MemberOrganization": "entityId",
  "CitationEvidence": "entityId",
  "ComplianceObligation": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-industry-association": {
    "objectType": "IndustryAssociation",
    "primaryKey": "entityId"
  },
  "publish-regulatory-rule": {
    "objectType": "RegulatoryRule",
    "primaryKey": "entityId"
  },
  "enroll-member-organization": {
    "objectType": "MemberOrganization",
    "primaryKey": "entityId"
  },
  "verify-citation-evidence": {
    "objectType": "CitationEvidence",
    "primaryKey": "entityId"
  },
  "fulfill-compliance-obligation": {
    "objectType": "ComplianceObligation",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
