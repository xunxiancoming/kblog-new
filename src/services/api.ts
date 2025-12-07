import { Configuration, DefaultApi } from "@/api/types";

const API_BASE_URL = process.env.BASE_URL || "http://localhost:3003";

class ApiService {
  apiClient: DefaultApi;

  constructor() {
    const config = new Configuration({ basePath: API_BASE_URL });

    this.apiClient = new DefaultApi(config);
  }
}

export const apiService = new ApiService().apiClient;
