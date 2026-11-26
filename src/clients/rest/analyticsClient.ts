// Copyright 2026 eBay Inc.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

import { GeneratedRestClient } from "./generatedRestClient.js";
import { assertTrustedUrl } from "../../configuration/allowedHosts.js";
import type { KiotaAuthProvider } from "../../configuration/kiotaAuthProvider.js";
import type { RequestOptions } from "../../configuration/requestOptions.js";
import type { AnalyticsAndReportingConfiguration } from "../../configuration/analyticsAndReportingConfiguration.js";
import {
  createClient as createHeyApiClient,
  createConfig as createHeyApiConfig,
  type Client as HeyApiClient,
} from "../../generated/analytics/client/index.js";
import {
  getCustomerServiceMetric,
  findSellerStandardsProfiles,
  getSellerStandardsProfile,
  getTrafficReport,
  type GetCustomerServiceMetricData,
  type GetSellerStandardsProfileData,
  type GetTrafficReportData,
} from "../../generated/analytics/index.js";

/** Typed analytics REST wrapper. One method per operationId over the generated hey-api client. */
export class AnalyticsClient extends GeneratedRestClient<HeyApiClient> {
  constructor(config: AnalyticsAndReportingConfiguration, auth: KiotaAuthProvider) {
    const baseUrl = config.analyticsBaseUrl ?? "https://api.ebay.com/sell/analytics/v1";
    assertTrustedUrl(baseUrl, config.allowedHosts);
    super(createHeyApiClient(createHeyApiConfig({ baseUrl })), auth, config, baseUrl);
  }

  async getCustomerServiceMetric(
    customerServiceMetricType: NonNullable<GetCustomerServiceMetricData["path"]>["customer_service_metric_type"],
    evaluationType: NonNullable<GetCustomerServiceMetricData["path"]>["evaluation_type"],
    query: GetCustomerServiceMetricData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getCustomerServiceMetric({
        client: this.client,
        throwOnError: true,
        path: { customer_service_metric_type: customerServiceMetricType, evaluation_type: evaluationType },
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async findSellerStandardsProfiles(
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      findSellerStandardsProfiles({
        client: this.client,
        throwOnError: true,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getSellerStandardsProfile(
    program: NonNullable<GetSellerStandardsProfileData["path"]>["program"],
    cycle: NonNullable<GetSellerStandardsProfileData["path"]>["cycle"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getSellerStandardsProfile({
        client: this.client,
        throwOnError: true,
        path: { program, cycle },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getTrafficReport(
    query: GetTrafficReportData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getTrafficReport({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }
}
