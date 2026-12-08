# Embedded studio

WebView2 is the first WPF candidate for [MCN-001A](../future-missions/MCN-001A.md). Check for the WebView2 Runtime on the target machine. Evergreen can be shared and serviced independently of the application. Fixed Version makes the application distributor responsible for shipping and updating its runtime. [Microsoft deployment guide](https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/distribution)

Evaluate CEF/CefSharp only against a recorded requirement, such as a rendering incompatibility or a need to distribute a controlled Chromium runtime. For the selected WPF build, inventory native libraries, resources, locales, prerequisites and third-party notices. Assign an owner for security updates and verify the effective sandbox. Compare cold-start time, peak working set and package bytes on the same workstation and workflow. MCN-000 supplies no benchmark or approved package version. CefSharp redistribution requires retaining the specified notices and disclaimer. [CefSharp project](https://github.com/cefsharp/CefSharp) · [License conditions](https://github.com/cefsharp/CefSharp/blob/master/LICENSE)

## What a CefSharp adapter could do

For browser-side diagnostics, both host candidates can use the Chrome DevTools Protocol to observe selected HTTP and WebSocket lifecycle events. A page-level socket wrapper can miss activity even if installed early. Keep frame observation optional and authorization at the broker. [Event selection, coverage and redaction](WORKFLOW-EVENT-EVIDENCE.md)

Treat the actual ComfyUI page as an active network client under either browser engine. Apply origin and navigation restrictions to the presentation surface. Backend mutations additionally require the [Nexus Security Kernel](NEXUS-SECURITY-KERNEL.md) and its broker. A hidden Queue button or disabled JavaScript binding cannot provide that guarantee.

| Mechanism | Proposed use and limit |
|---|---|
| Asynchronous JavaScript binding | A named object registered in `JavascriptObjectRepository` can be bound with `CefSharp.BindObjectAsync`. If needed for a GUI-only action, expose a proposal method with a closed input schema. Return a sanitized status or opaque operation ID. [Binding guide](https://github.com/cefsharp/CefSharp/wiki/General-Usage) |
| Navigation and request selection | `IRequestHandler.OnBeforeBrowse` can cancel navigation. `GetResourceRequestHandler` selects handling for individual resource requests. Check the expected origin and separately handle subframes, redirects and new windows. [Request handler](https://github.com/cefsharp/CefSharp/blob/master/CefSharp/Handler/RequestHandler.cs) |
| Per-resource policy and observation | `IResourceRequestHandler.OnBeforeResourceLoad` can deny a load. Completion callbacks can enqueue bounded metadata such as operation ID, route name, status and elapsed time. Keep database writes off the CEF I/O thread. [Resource request handler](https://github.com/cefsharp/CefSharp/blob/master/CefSharp/Handler/ResourceRequestHandler.cs) |
| Host-owned content | `GetResourceHandler` can select an `IResourceHandler` to supply a response. A registered custom scheme could serve a fixed set of bundled UI resources. It should have no general file-path mapping or command dispatch. [CefSharp usage guide](https://github.com/cefsharp/CefSharp/wiki/General-Usage) |

These are documented API capabilities. Native integration remains untested. The [permission boundary](PERMISSION-BOUNDARY.md) applies even when a page loads from the expected origin. The [host acceptance test](MINIMAL-NATIVE-HOST.md) calls for independent evidence that a displayed page cannot submit work outside the controller.
