export interface BatchRecord {
  batchCode: string;
  perfumeId: string;
  arrivedAt: string;
  invoicePhotoUrl?: string;
  sealPhotoUrl?: string;
  supplier?: string;
  notes?: string;
}
