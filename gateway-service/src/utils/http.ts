import { IResponse } from './interfaces/common';

// HTTP request хийх utility function
export const makeHttpRequest = async (
  url: string,
  method: string,
  headers: Record<string, string>,
  body?: object
): Promise<IResponse> => {
  const requestOptions: RequestInit = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
  };

  // POST, PUT, PATCH request-үүдэд body-г JSON-д шалгаруулах
  if (body && method !== 'GET') requestOptions.body = JSON.stringify(body);

  // HTTP request хийх
  const response = await fetch(url, requestOptions);

  // HTTP request-ийн амжилтгүй үед харах
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

  // HTTP request-ийн амжилттай үед JSON-д шалгаруулах
  return (await response.json()) as IResponse;
};
