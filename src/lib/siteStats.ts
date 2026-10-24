export const SITE_STATS = {
  signedUp: 440,
  sessions: 1694,
  studentHours: 6511.19,
  attendanceRate: 74.18,
  towns: 4,
  tutors: 6,
};

export const shown = {
  signedUp: Math.round(SITE_STATS.signedUp / 50) * 50,
  sessions: Math.round(SITE_STATS.sessions / 100) * 100,
  studentHours: Math.floor(SITE_STATS.studentHours / 100) * 100,
  attendance: Math.round(SITE_STATS.attendanceRate * 10) / 10,
};
