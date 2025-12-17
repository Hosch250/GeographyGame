import { createContext, useContext, type ReactNode } from "react";
import env from "../environment";
import { userContext } from "./UserContext";

export type httpContextType = {
  get<T>(path: string): Promise<T>;
  post<T>(path: string, body?: object): Promise<T>;
  put<T>(path: string, body?: object): Promise<T>;
  del(path: string): Promise<void>;
};

const notImplemented = () => {
  throw new Error("Not Implemented");
};

// eslint-disable-next-line react-refresh/only-export-components
export const httpContext = createContext<httpContextType>({
  get: notImplemented,
  post: notImplemented,
  put: notImplemented,
  del: notImplemented,
});

export default function HttpProvider({ children }: { children: ReactNode }) {
  const { me } = useContext(userContext);

  const get = async <T,>(path: string) => {
    const response = await fetch(`${env.apiServer}/${path}`, {
      headers: { Authorization: `Basic ${me.userId}` },
    });

    if (response.status < 200 || response.status >= 300) {
      throw response;
    }

    if (response.headers.get("Content-Type")?.startsWith("text/plain")) {
      return response.text() as T;
    }

    if (response.headers.get("Content-Type")?.startsWith("application/zip")) {
      return response.blob() as T;
    }

    return (await response.json()) as T;
  };

  const post = async <T,>(path: string, body: object) => {
    const headers: HeadersInit = {
      Authorization: `Basic ${me.userId}`,
    };

    if (!(body instanceof FormData)) {
      headers["Content-Type"] = "application/json";
    }

    const response = await fetch(`${env.apiServer}/${path}`, {
      method: "POST",
      headers,
      body: body instanceof FormData ? body : JSON.stringify(body),
    });

    if (response.status < 200 || response.status >= 300) {
      throw response;
    }

    return (await response.json()) as T;
  };

  const put = async <T,>(path: string, body: object) => {
    const headers: HeadersInit = {
      Authorization: `Basic ${me.userId}`,
    };

    if (!(body instanceof FormData)) {
      headers["Content-Type"] = "application/json";
    }

    const response = await fetch(`${env.apiServer}/${path}`, {
      method: "PUT",
      headers,
      body: body instanceof FormData ? body : JSON.stringify(body),
    });

    if (response.status < 200 || response.status >= 300) {
      throw response;
    }

    return (await response.json()) as T;
  };

  const del = async (path: string) => {
    const response = await fetch(`${env.apiServer}/${path}`, {
      method: "DELETE",
      headers: {
        Authorization: `Basic ${me.userId}`,
      },
    });

    if (response.status < 200 || response.status >= 300) {
      throw response;
    }
  };

  return (
    <httpContext.Provider value={{ get, post, put, del }}>
      {children}
    </httpContext.Provider>
  );
}
