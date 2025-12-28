export type BatteryStatus = 'UNKNOWN' | 'NORMAL' | 'LOW' | 'VERY_LOW';

const batteryStatusMap: {[key: number]: BatteryStatus} = {
  '-1': 'UNKNOWN',
  0: 'NORMAL',
  1: 'LOW',
  2: 'VERY_LOW',
};

export function mapBatteryStatus(statusCode: number): BatteryStatus {
  return batteryStatusMap[statusCode] || 'UNKNOWN';
}
