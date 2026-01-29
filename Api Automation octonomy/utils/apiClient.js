const { request } = require('@playwright/test');

class ApiClient {
  constructor(baseURL, defaultHeaders = {}) {
    this.baseURL = baseURL;
    this.defaultHeaders = {
      'Content-Type': 'application/json',
      ...defaultHeaders,
    };
    this.context = null;
  }

  async init() {
    this.context = await request.newContext({
      baseURL: this.baseURL,
      extraHTTPHeaders: this.defaultHeaders,
    });
    return this;
  }

  async get(endpoint, options = {}) {
    const { headers = {}, params = {} } = options;
    const url = this._buildUrl(endpoint, params);
    
    const response = await this.context.get(url, {
      headers: { ...this.defaultHeaders, ...headers },
    });
    
    return {
      status: response.status(),
      statusText: response.statusText(),
      headers: response.headers(),
      body: await response.json().catch(() => response.text()),
      ok: response.ok(),
    };
  }

  async post(endpoint, data = {}, options = {}) {
    const { headers = {} } = options;
    
    const response = await this.context.post(endpoint, {
      headers: { ...this.defaultHeaders, ...headers },
      data: data,
    });
    
    return {
      status: response.status(),
      statusText: response.statusText(),
      headers: response.headers(),
      body: await response.json().catch(() => response.text()),
      ok: response.ok(),
    };
  }

  async put(endpoint, data = {}, options = {}) {
    const { headers = {} } = options;
    
    const response = await this.context.put(endpoint, {
      headers: { ...this.defaultHeaders, ...headers },
      data: data,
    });
    
    return {
      status: response.status(),
      statusText: response.statusText(),
      headers: response.headers(),
      body: await response.json().catch(() => response.text()),
      ok: response.ok(),
    };
  }

  async patch(endpoint, data = {}, options = {}) {
    const { headers = {} } = options;
    
    const response = await this.context.patch(endpoint, {
      headers: { ...this.defaultHeaders, ...headers },
      data: data,
    });
    
    return {
      status: response.status(),
      statusText: response.statusText(),
      headers: response.headers(),
      body: await response.json().catch(() => response.text()),
      ok: response.ok(),
    };
  }

  async delete(endpoint, options = {}) {
    const { headers = {} } = options;
    
    const response = await this.context.delete(endpoint, {
      headers: { ...this.defaultHeaders, ...headers },
    });
    
    return {
      status: response.status(),
      statusText: response.statusText(),
      headers: response.headers(),
      body: await response.json().catch(() => response.text()),
      ok: response.ok(),
    };
  }

  _buildUrl(endpoint, params = {}) {
    if (Object.keys(params).length === 0) {
      return endpoint;
    }
    
    const queryString = new URLSearchParams(params).toString();
    return `${endpoint}?${queryString}`;
  }

  setHeaders(headers) {
    this.defaultHeaders = { ...this.defaultHeaders, ...headers };
  }

  setAuth(token, type = 'Bearer') {
    this.defaultHeaders['Authorization'] = `${type} ${token}`;
  }

  clearAuth() {
    delete this.defaultHeaders['Authorization'];
  }

  async dispose() {
    if (this.context) {
      await this.context.dispose();
    }
  }
}

module.exports = ApiClient;
