const PACKAGES = [
  "fmt","errors","io","os","bufio","bytes","strings","strconv",
  "unicode","unicode_utf8","unicode_utf16",

  "math","math_bits","math_rand","sort","slices","cmp","time",
  "context","sync","sync_atomic",

  "reflect","runtime","runtime_debug","runtime_metrics",
  "runtime_pprof","runtime_trace","log","log_slog","flag",

  "path","path_filepath","regexp",

  "encoding_json","encoding_xml","encoding_csv",
  "encoding_base64","encoding_hex","encoding_binary",

  "crypto","crypto_rand","crypto_sha1","crypto_sha256",
  "crypto_sha512","crypto_md5","crypto_hmac","crypto_subtle",
  "crypto_tls","crypto_x509",

  "hash","hash_crc32","hash_crc64","hash_fnv",

  "compress_gzip","compress_zlib","compress_flate",
  "archive_zip","archive_tar",

  "net","net_url","net_http","net_http_httptest",
  "net_http_httptrace","net_http_httputil",
  "net_http_cookiejar","net_mail","net_smtp","net_textproto",

  "mime","mime_multipart","mime_quotedprintable",

  "database_sql",

  "html","html_template","text_template",

  "go_parser","go_ast","go_token","go_format","go_printer",
  "go_doc","go_types","go_build",

  "os_exec","os_signal","os_user","io_fs","io_ioutil","embed",

  "testing","testing_quick",

  "container_heap","container_list","container_ring",

  "image","image_color","image_draw","image_png",
  "image_jpeg","image_gif"
];

const app = document.getElementById("app");

function router() {
  const hash = location.hash;

  if (!hash || hash === "#") {
    renderPackages();
    return;
  }

  const pkg = hash.replace("#/", "");
  renderPackage(pkg);
}

window.addEventListener("hashchange", router);

function renderPackages() {
  app.innerHTML = `
    <div class="grid"></div>
  `;

  const grid = document.querySelector(".grid");

  PACKAGES.forEach(pkg => {
    const btn = document.createElement("button");
    btn.textContent = pkg.replaceAll("_", "/");

    btn.onclick = () => {
      location.hash = `/${pkg}`;
    };

    grid.appendChild(btn);
  });
}

async function renderPackage(pkg) {
  app.innerHTML = `
    <div class="top">
      <button class="back">←</button>
      <div class="title">${pkg.replaceAll("_", "/")}</div>
    </div>

    <pre><code class="doc md markdown"></code></pre>
  `;

  document.querySelector(".back").onclick = () => {
    location.hash = "#";
  };

  const res = await fetch(`data/${pkg}.txt`);
  const text = await res.text();

  // document.querySelector(".doc").innerHTML = text;
  const el = document.querySelector(".doc");
  el.textContent = text;

  hljs.highlightElement(el);
}

router();
