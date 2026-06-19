/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from "react";

export default function App() {
  useEffect(() => {
    window.location.replace("https://www.siteutil.com.br/app");
  }, []);

  return null;
}
