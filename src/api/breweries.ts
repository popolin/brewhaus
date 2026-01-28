import axios, { type AxiosInstance, type AxiosError } from "axios";
import { trackError } from "@/utils/errorTracking";

/**
 * Custom error thrown when a brewery is not found.
 */
export class BreweryNotFoundError extends Error {
  constructor(_id: string) {
    super(`Brewery not found. It may have been removed or the ID is incorrect.`);
    this.name = "BreweryNotFoundError";
  }
}

/**
 * Brewery data structure.
 * @see https://www.openbrewerydb.org/documentation#query-parameters-3
 */
export type Brewery = {
  id: string;
  name: string;
  brewery_type?: string;
  city?: string;
  state?: string;
  country?: string;
  website_url?: string;
  street?: string;
  postal_code?: string;
};

/**
 * Parameters for listing breweries.
 * @see https://www.openbrewerydb.org/documentation#query-parameters-3
 */
type ListParams = {
  page: number;
  perPage: number;
  query?: string;
  signal?: AbortSignal;
};

/**
 * Service for interacting with the Open Brewery DB API.
 * @see https://www.openbrewerydb.org/documentation
 */
export class BreweryService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: "https://api.openbrewerydb.org/v1",
      timeout: 10000,
    });

    this.api.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        trackError("API", new Error(error.message || "API request failed"), {
          url: error.config?.url,
          method: error.config?.method,
          status: error.response?.status,
          statusText: error.response?.statusText,
          data: error.response?.data,
        });

        return Promise.reject(error);
      }
    );
  }

  async listBreweries(params: ListParams): Promise<Brewery[]> {
    const { query: rawQuery, perPage, page, signal } = params;
    const query = rawQuery?.trim();
    const { data } = await this.api.get<Brewery[]>("/breweries", {
      params: {
        page,
        per_page: perPage,
        ...(query && { query }),
      },
      signal,
    });
    return data;
  }

  async getBreweryById(id: string, signal?: AbortSignal): Promise<Brewery> {
    try {
      const { data } = await this.api.get<Brewery>(`/breweries/${encodeURIComponent(id)}`, {
        signal,
      });
      return data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        throw new BreweryNotFoundError(id);
      }
      throw error;
    }
  }
}

export const breweryService = new BreweryService();
