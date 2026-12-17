const REQUIRED_SECTIONS = Object.freeze([
  'massProperties',
  'frontWingPolar',
  'stabilizerPolar',
  'surfaceGeometry',
  'waterContacts',
  'waterField'
]);

/**
 * Vérifie qu'un dossier de calibration autorise un essai V3 en conditions réelles.
 * Les valeurs seules ne suffisent pas : chaque famille doit avoir une provenance
 * mesurée, un protocole et une validation explicite.
 */
export function inspectV3Calibration(calibration) {
  const issues = [];
  if (!calibration || typeof calibration !== 'object') {
    return { ready: false, issues: ['Dossier de calibration absent'] };
  }
  if (calibration.status !== 'validated') {
    issues.push('Statut global différent de « validated »');
  }
  if (!calibration.revision || typeof calibration.revision !== 'string') {
    issues.push('Révision de calibration absente');
  }
  if (!calibration.validatedAt || !Number.isFinite(Date.parse(calibration.validatedAt))) {
    issues.push('Date de validation ISO absente ou invalide');
  }
  if (!calibration.validatedBy || typeof calibration.validatedBy !== 'string') {
    issues.push('Responsable de validation non renseigné');
  }
  for (const section of REQUIRED_SECTIONS) {
    const entry = calibration.sections?.[section];
    if (!entry || entry.status !== 'measured') {
      issues.push(`Données ${section} non mesurées`);
      continue;
    }
    if (!entry.source || typeof entry.source !== 'string') {
      issues.push(`Source de mesure absente pour ${section}`);
    }
    if (!entry.method || typeof entry.method !== 'string') {
      issues.push(`Méthode de mesure absente pour ${section}`);
    }
    if (!entry.uncertainty || typeof entry.uncertainty !== 'string') {
      issues.push(`Incertitude non documentée pour ${section}`);
    }
  }
  return { ready: issues.length === 0, issues };
}

/** Refuse explicitement tout raccordement réel sans calibration complète et traçable. */
export function assertV3CalibrationReady(calibration) {
  const report = inspectV3Calibration(calibration);
  if (!report.ready) {
    throw new Error('Calibration V3 insuffisante : ' + report.issues.join('; '));
  }
  return report;
}

export const V3_CALIBRATION_REQUIRED_SECTIONS = REQUIRED_SECTIONS;
