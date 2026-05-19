import type { ProfessionalSituation } from "@/types/simulation";

const BASE_DOCUMENTS = [
  "RG e CPF de todos os integrantes da família",
  "Comprovante de estado civil (certidão de casamento ou declaração de união estável)",
  "Comprovante de residência atualizado",
  "Certidão negativa de propriedade de imóvel",
  "Declaração de não ter recebido subsídio habitacional federal",
];

const PROFESSIONAL_DOCUMENTS: Record<ProfessionalSituation, string[]> = {
  clt: [
    "Contracheques dos últimos 3 meses",
    "Carteira de Trabalho (páginas de identificação e contrato atual)",
  ],
  autonomo: [
    "Declaração de renda própria ou extratos bancários dos últimos 6 meses",
    "Declaração de Imposto de Renda (se houver)",
  ],
  mei: [
    "Certificado MEI (CCMEI)",
    "Declaração anual do MEI (DASN-SIMEI)",
    "Extratos ou notas que comprovem faturamento",
  ],
  servidor: [
    "Contracheques dos últimos 3 meses",
    "Comprovante de vínculo com o órgão público",
  ],
  desempregado: [
    "Extrato do FGTS ou seguro-desemprego (se aplicável)",
    "Comprovante de renda do cônjuge ou familiar que compõe a renda",
  ],
};

export function getDocumentChecklist(
  professionalSituation: ProfessionalSituation,
  usesFgts: boolean,
): string[] {
  const docs = [
    ...BASE_DOCUMENTS,
    ...PROFESSIONAL_DOCUMENTS[professionalSituation],
  ];

  if (usesFgts) {
    docs.push("Extrato da conta vinculada do FGTS (Caixa ou app FGTS)");
  }

  return docs;
}
