import "./ssr-shim";
import React from "react";
import { PassThrough } from "stream";
import { renderToPipeableStream } from "react-dom/server";
import { HelmetProvider } from "react-helmet-async";
import App from "../src/App";

HelmetProvider.canUseDOM = false;

function renderRoute(location) {
  const helmetContext = {};
  return new Promise((resolve, reject) => {
    const { pipe } = renderToPipeableStream(
      <App helmetContext={helmetContext} location={location} />,
      {
        onAllReady() {
          const buffer = new PassThrough();
          const chunks = [];
          buffer.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
          buffer.on("end", () => {
            resolve({
              html: Buffer.concat(chunks).toString("utf8"),
              helmet: helmetContext.helmet,
              keys: Object.keys(helmetContext),
            });
          });
          pipe(buffer);
        },
        onError(error) {
          reject(error);
        },
      }
    );
  });
}

module.exports = { renderRoute };
