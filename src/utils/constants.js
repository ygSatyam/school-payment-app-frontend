export const TRANSACTION_STATUS = {
  SUCCESS: 'success',
  PENDING: 'pending',
  FAILED: 'failed',
  INITIATED: 'initiated',
};

export const STATUS_OPTIONS = [
  { value: '', label: 'All Statuses' },
  { value: TRANSACTION_STATUS.SUCCESS, label: 'Success' },
  { value: TRANSACTION_STATUS.PENDING, label: 'Pending' },
  { value: TRANSACTION_STATUS.FAILED, label: 'Failed' },
  { value: TRANSACTION_STATUS.INITIATED, label: 'Initiated' },
];

export const SORT_OPTIONS = [
  { value: 'payment_time', label: 'Payment Time' },
  { value: 'order_amount', label: 'Order Amount' },
  { value: 'transaction_amount', label: 'Transaction Amount' },
  { value: 'status', label: 'Status' },
];

export const SCHOOL_OPTIONS = [
  { value: '65b0e6293e9f76a9694d84b4', label: 'Main Campus' },
  { value: '65b0e6293e9f76a9694d84b5', label: 'North Campus' },
  { value: '65b0e6293e9f76a9694d84b6', label: 'South Campus' },
];