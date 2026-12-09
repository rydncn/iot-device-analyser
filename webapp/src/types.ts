export type Data = {
  ip: string;
  main: {
    host: string;
    mac: string;
    os: string;
    state: string;
    vendor: string;
  };
  os_family: [];
  os_name: [];
  post_service: Record<string, unknown>;
  protocols: [];
  scan_initiated: string;
  username: string;
  vulnerability_details: [];
  vulners_scan: [];
};

export type UserScanData = {
  data: Data[];
  timestamp: string;
};

export type UserData = {
  scans: UserScanData[];
  id: number;
  user_id: string;
  data: Data[];
  timestamp: string;
};

export type Vulnerability = {
  host: string;
  port: number;
  username: string;
  vulnerabilities: object;
};

export type Scan = {
  ip: string;
  main: {
    mac: string;
    os: string;
    state: string;
    vendor: string;
    os_family: [];
  };
  os_name: [
    {
      osname: string;
      accuracy: string;
    },
  ];
  port_service: [];
  scan_initiated: Date;
  vulners_scan: [
    {
      host: string;
      port: number;
      vulnerabilities: [
        {
          cve_link: string;
          cvss_score: string;
        },
      ];
    },
  ];
  vulnerability_details: [
    {
      host: string;
      port: number;
      vulnerabilities: [
        {
          description: string;
          exploit_status: string;
        },
      ];
    },
  ];
};

export type Scans = {
  id: number;
  timestamp: Date;
  user_id: string;
  data: Scan[];
};
