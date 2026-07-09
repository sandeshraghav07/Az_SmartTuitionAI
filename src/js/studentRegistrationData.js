export const registrationFormDefaults = {
  fullName: '',
  gradeClass: 'Class 10',
  batchSection: 'Batch A',
  parentPhone: '',
  email: '',
  monthlyFee: '2500',
  joiningDate: new Date().toISOString().split('T')[0]
};

export const gradeOptions = [
  'Class 8',
  'Class 9',
  'Class 10',
  'Class 11',
  'Class 12'
];

export const batchOptions = [
  'Batch A (Morning)',
  'Batch B (Evening)',
  'Batch C (Weekend)'
];