const API_URL = process.env.NEXT_PUBLIC_API_URL;

export type ServiceStatus = "up" | "down";

export type Health = {
  api: ServiceStatus;
  database: ServiceStatus;
  redis: ServiceStatus;
};

export async function getHealth(): Promise<Health> {
  const response = await fetch(`${API_URL}/health`);

  if (!response.ok) {
    throw new Error(`API trả về lỗi ${response.status}`);
  }

  return response.json();
}
