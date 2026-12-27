import {getAuthTokens} from "./auth";
import {BASE_URL} from "./constants";

async function request(path, {withAuth = false, headers, body, ...options} = {}) {
  const url = path.startsWith("http") ? path : `${BASE_URL}${path}`;

  const requestHeaders = {...headers};

  let processedBody = body;
  if (body !== undefined && !(body instanceof FormData)) {
    requestHeaders["Content-Type"] = "application/json";
    processedBody = JSON.stringify(body);
  }

  if (withAuth && !requestHeaders.Authorization) {
    const {accessToken} = await getAuthTokens();
    if (accessToken) {
      requestHeaders.Authorization = `Bearer ${accessToken}`;
    }
  }

  const response = await fetch(url, {
    ...options,
    headers: requestHeaders,
    body: processedBody,
  });

  if (!response.ok) {
    const error = new Error(`HTTP error! status: ${response.status}`);
    error.status = response.status;
    throw error;
  }

  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

export async function get(path, options = {}) {
  return request(path, {
    ...options,
    method: "GET",
  });
}

export async function post(path, data, options = {}) {
  return request(path, {
    ...options,
    method: "POST",
    body: data,
  });
}

export async function patch(path, data, options = {}) {
  return request(path, {
    ...options,
    method: "PATCH",
    body: data,
  });
}

export async function del(path, options = {}) {
  return request(path, {
    ...options,
    method: "DELETE",
  });
}
