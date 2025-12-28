import {NodeSSH} from 'node-ssh';
import {parseString} from 'xml2js';

import {BatteryStatus, mapBatteryStatus} from './ssh.mapper';

export class SSHService {
  private host: string;
  private username: string;
  private privateKey: string;
  private passphrase: string | null;
  private ssh: NodeSSH;

  constructor(
    host: string,
    username: string,
    privateKey: string,
    passphrase: string | null = null,
  ) {
    this.host = host;
    this.username = username;
    this.privateKey = privateKey;
    this.passphrase = passphrase;
    this.ssh = new NodeSSH();
  }

  async connect(): Promise<void> {
    try {
      await this.ssh.connect({
        host: this.host,
        port: 22,
        username: this.username,
        privateKey: this.privateKey,
        passphrase: this.passphrase,
      });
    } catch (error: any) {
      throw new Error(`SSH Connection Error: ${error.message}`);
    }
  }

  async executeCommand(command: string): Promise<string> {
    try {
      const {stdout, stderr} = await this.ssh.execCommand(command);
      if (stderr) {
        throw new Error(`Command Error: ${stderr}`);
      }
      return stdout.trim();
    } catch (error: any) {
      throw new Error(`SSH Command Execution Error: ${error.message}`);
    }
  }

  async openDoor(lockerName: string): Promise<{
    status: 'success' | 'error';
    message: string;
    original_error?: string;
  }> {
    const command = `python3 open_locker.py --locker_name '${lockerName}'`;

    try {
      const {stdout, stderr} = await this.ssh.execCommand(command);

      if (stderr) {
        return {
          status: 'error',
          message: 'Command Error',
          original_error: stderr,
        };
      }

      const xmlStart = stdout.indexOf('<?xml');
      if (xmlStart === -1) {
        return {status: 'error', message: 'Invalid XML response'};
      }
      const xmlContent = stdout.substring(xmlStart);

      return new Promise((resolve, reject) => {
        parseString(xmlContent, (err: Error | null, result: any) => {
          if (err) {
            return resolve({
              status: 'error',
              message: 'XML parsing error',
              original_error: err.message,
            });
          }
          const errorCode = parseInt(result.Response.ErrorCode[0]);
          if (errorCode !== 0) {
            const response = result.Response.ErrorMessage[0];
            return resolve({
              status: 'error',
              message: 'Salto error',
              original_error: response,
            });
          }

          return resolve({status: 'success', message: 'Door Opened'});
        });
      });
    } catch (error: any) {
      return {
        status: 'error',
        message: 'SSH Command Execution Error',
        original_error: error.message,
      };
    }
  }

  async getBattery(lockerName: string): Promise<{
    status: 'success' | 'error';
    message: BatteryStatus | string;
    original_error?: string;
  }> {
    const command = `python3 get_battery.py --locker_name '${lockerName}'`;

    try {
      const {stdout, stderr} = await this.ssh.execCommand(command);

      if (stderr) {
        return {
          status: 'error',
          message: 'Command Error',
          original_error: stderr,
        };
      }

      const xmlStart = stdout.indexOf('<?xml');
      if (xmlStart === -1) {
        return {status: 'error', message: 'Invalid XML response'};
      }
      const xmlContent = stdout.substring(xmlStart);

      return new Promise((resolve, reject) => {
        parseString(xmlContent, (err: Error | null, result: any) => {
          if (err) {
            return resolve({
              status: 'error',
              message: 'XML parsing error',
              original_error: err.message,
            });
          }

          const batteryStatus = parseInt(result.Response.BatteryStatus[0]);
          const response = mapBatteryStatus(batteryStatus);

          return resolve({status: 'success', message: response});
        });
      });
    } catch (error: any) {
      return {
        status: 'error',
        message: 'SSH Command Execution Error',
        original_error: error.message,
      };
    }
  }

  async generateMobileKey(reservationId: number): Promise<{
    status: 'success' | 'error';
    message: string;
    original_error?: string;
  }> {
    // const pmsCommand = dbReservation.has_physical_key ? 'CCMB' : 'CNMB';
    const command = `python3 generate_mobile_key.py --room_name 'TO 5A' --exp_date 1300191024`;

    try {
      const {stdout, stderr} = await this.ssh.execCommand(command);
      console.log('stdout', stdout);
      console.log('stderr', stderr);
      if (stderr) {
        return {
          status: 'error',
          message: 'Command Error',
          original_error: stderr,
        };
      }

      if (stdout.includes('Error')) {
        return {
          status: 'error',
          message: 'PMS error',
          original_error: stdout.replace('Error:', ''),
        };
      }

      // Format key
      const response = stdout;

      return {status: 'success', message: response};
    } catch (error: any) {
      return {
        status: 'error',
        message: 'SSH Command Execution Error',
        original_error: error.message,
      };
    }
  }
  async encodeCard(
    kioskId: number,
    reservationId: number,
  ): Promise<{
    status: 'success' | 'error';
    message: string;
    original_error?: string;
  }> {
    try {
      const command = `cat encode_card.py`;

      const {stdout, stderr} = await this.ssh.execCommand(command);

      if (stderr) {
        return {
          status: 'error',
          message: 'Command Error',
          original_error: stderr,
        };
      }

      if (stdout.includes('Error')) {
        return {
          status: 'error',
          message: 'PMS error',
          original_error: stdout.replace('Error:', ''),
        };
      }

      // Format key
      const response = stdout.replace('CN|', '').replace('|', '').trim();

      // dbReservation.has_physical_key = true;
      // await dbReservation.save();

      return {status: 'success', message: response};
    } catch (error: any) {
      return {
        status: 'error',
        message: 'SSH Command Execution Error',
        original_error: error.message,
      };
    }
  }

  close(): void {
    this.ssh.dispose();
  }
}
