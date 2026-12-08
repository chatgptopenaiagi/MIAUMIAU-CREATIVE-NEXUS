# Following a take from queue to artifact

**Design proposal.** The broker would associate its operation ID with the prompt ID returned by an approved HTTP submission. Its upstream WebSocket can then supply progress for that job. Optional browser diagnostics observe traffic in the embedded browser's own target. They cannot see requests made solely by the native broker, and a silent browser trace proves nothing about upstream mutations. [ComfyUI server routes](https://docs.comfy.org/development/comfyui-server/comms_routes)

## Browser diagnostics

| Chrome DevTools Protocol Network events | What they could establish |
|---|---|
| `requestWillBeSent`, `responseReceived`, `loadingFinished`, `loadingFailed`, `dataReceived` | HTTP lifecycle, timing and transferred byte counts. Body capture is unnecessary. |
| `webSocketCreated`, `webSocketWillSendHandshakeRequest`, `webSocketHandshakeResponseReceived` | Socket identity and observed handshake stages. Creation alone does not establish a successful connection. |
| `webSocketFrameSent`, `webSocketFrameReceived`, `webSocketFrameError`, `webSocketClosed` | Direction, opcode, timing and closure. An unexpected outbound frame is a diagnostic observation. |

WebView2 exposes CDP methods and event receivers. A future adapter could subscribe with `GetDevToolsProtocolEventReceiver` and enable the Network domain using `CallDevToolsProtocolMethodAsync`. CefSharp offers a DevTools client with a typed Network domain. Attach to the intended browser target, detach on navigation or close, and record gaps. Treat HTTP resource callbacks and early JavaScript socket wrappers as incomplete observation surfaces. The design grants neither a frame veto nor execution authority through CDP. HTTP operations such as submission, upload, queue mutation and interrupt still require the broker. [Network protocol](https://github.com/ChromeDevTools/devtools-protocol/blob/master/pdl/domains/Network.pdl) · [WebView2 CDP](https://learn.microsoft.com/en-us/microsoft-edge/webview2/how-to/chromium-devtools-protocol) · [CefSharp DevTools usage](https://github.com/cefsharp/CefSharp/wiki/General-Usage)

### Recognizing a browser connection

For a future diagnostic run, initialize the WebView2 or CefSharp target, register the selected event handlers, then await `Network.enable` before navigating to the studio. If attachment happens later or fails, mark the observation window incomplete. For an HTTP/1.1 WebSocket upgrade, correlate the dedicated handshake events by CDP request ID. A valid upgrade includes a 101 response and the protocol's accept check. The browser handles the handshake. A diagnostic receipt needs only the sanitized route label, observed status and timing. Ordinary HTTP event pairs are unnecessary for this check. [CDP Network schema](https://github.com/ChromeDevTools/devtools-protocol/blob/master/pdl/domains/Network.pdl) · [RFC 6455 opening handshake](https://www.rfc-editor.org/rfc/rfc6455.html#section-4)

Use the sent/received event name for direction. RFC 6455 requires client frames to be masked and server frames to be unmasked, including over TLS. Masking confers no confidentiality or authority. CDP already exposes the logical message: opcode 1 carries text, opcode 2 carries base64-encoded binary data, and control opcodes take a separate path. Never apply wire unmasking to CDP payloads. The `webSocketClosed` event supplies a request ID and timestamp. Leave a close code or reason unknown unless independently observed. [RFC 6455 framing](https://www.rfc-editor.org/rfc/rfc6455.html#section-5.3) · [CDP field definitions](https://github.com/ChromeDevTools/devtools-protocol/blob/master/pdl/domains/Network.pdl)

ComfyUI's example uses `clientId` for the socket and `client_id` in the HTTP prompt submission to route updates. One client can submit multiple jobs. Match a job using the returned prompt ID and the broker's operation mapping. Keep client IDs, handshake headers, nonces and raw payloads out of persistent receipts. [Upstream client example](https://github.com/Comfy-Org/ComfyUI/blob/master/script_examples/websockets_api_example.py)

**Future fixture check.** Give two simulated prompts the same client, connect the observer late, and supply a socket-close event without a reason. Expect an incomplete observation window, separate job histories, an unknown close reason and zero executor calls. A successful handshake alone adds no job receipt.

## Interpret upstream events

For recognized text frames, validate the `type` and `data` envelope and field types before projecting a small event record. Keep the CDP request ID, ComfyUI prompt ID and Nexus operation ID in separate namespaces. Accept job-specific observations only for the broker's correlated prompt. Record the observation clock separately from an optional server timestamp. [ComfyUI message definitions](https://docs.comfy.org/development/comfyui-server/comms_messages)

| Message | Meaning for the proposed receipt |
|---|---|
| `status` | Queue depth or connection status, when supplied. A global queue count cannot identify a take. |
| `execution_start`, `execution_cached` | Record start and the known node IDs whose cached values were reused. |
| `executing`, `progress` | Identify the active node when present. Record bounded numeric progress and its maximum. An absent or zero maximum has no percentage. A null node is an end-of-executing signal. |
| `executed` | A node returned UI output. Keep only the permitted summary. Many nodes produce no such message. |
| `execution_success`, `execution_error`, `execution_interrupted` | Record the reported terminal outcome. Verify the expected project artifact and digest separately before marking the take verified. |

Client messages and extension events may vary by build. Where implemented, capability negotiation such as `feature_flags` is separate from permission to perform work. Handle queue changes and interruption through their registered HTTP operations. Unknown or malformed events produce bounded diagnostics and cannot advance the job. On lost, repeated or conflicting events, record uncertainty and reconcile with scoped history and artifact evidence. [Server implementation](https://github.com/Comfy-Org/ComfyUI/blob/master/server.py)

**Binary previews.** CDP represents binary frame data in base64. Upstream preview formats depend on event type. A legacy image preview can have a four-byte event ID followed by a four-byte format ID and image bytes. A metadata variant uses the second word for metadata length before metadata and image bytes. The two words use network byte order. Custom binary layouts require their own contract. Default to discarding payloads. A future separately approved preview feature must bound lengths before decoding, associate the artifact with a project and keep raw images, headers, session IDs, prompts and error bodies out of the SQLite event journal. [CDP Network protocol](https://github.com/ChromeDevTools/devtools-protocol/blob/master/pdl/domains/Network.pdl) · [ComfyUI preview encoding](https://github.com/Comfy-Org/ComfyUI/blob/master/server.py)

**Proposed acceptance trace.** For a synthetic job, observe start, partial progress, a cached node and reported success. Withhold the output file: the result must remain unverified. Supply a matching artifact to the independent verifier and expect one verified receipt. Repeat with another job's event, a truncated binary preview, an unexpected outbound frame and a disconnected observer. None may dispatch work, expose a payload or manufacture success.
