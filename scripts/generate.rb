packages = [
  "fmt","errors","io","os","bufio","bytes","strings","strconv",
  "unicode","unicode/utf8","unicode/utf16",

  "math","math/bits","math/rand","sort","slices","cmp","time",
  "context","sync","sync/atomic",

  "reflect","runtime","runtime/debug","runtime/metrics",
  "runtime/pprof","runtime/trace","log","log/slog","flag",

  "path","path/filepath","regexp",

  "encoding/json","encoding/xml","encoding/csv",
  "encoding/base64","encoding/hex","encoding/binary",

  "crypto","crypto/rand","crypto/sha1","crypto/sha256",
  "crypto/sha512","crypto/md5","crypto/hmac","crypto/subtle",
  "crypto/tls","crypto/x509",

  "hash","hash/crc32","hash/crc64","hash/fnv",

  "compress/gzip","compress/zlib","compress/flate",
  "archive/zip","archive/tar",

  "net","net/url","net/http","net/http/httptest",
  "net/http/httptrace","net/http/httputil",
  "net/http/cookiejar","net/mail","net/smtp","net/textproto",

  "mime","mime/multipart","mime/quotedprintable",

  "database/sql",

  "html","html/template","text/template",

  "go/parser","go/ast","go/token","go/format","go/printer",
  "go/doc","go/types","go/build",

  "os/exec","os/signal","os/user","io/fs","io/ioutil","embed",

  "testing","testing/quick",

  "container/heap","container/list","container/ring",

  "image","image/color","image/draw","image/png",
  "image/jpeg","image/gif"
]

Dir.mkdir("data") unless Dir.exist?("data")

packages.each do |pkg|
  filename = pkg.gsub("/", "_")
  path = "data/#{filename}.txt"

  puts "→ #{pkg}"

  output = `go doc -all #{pkg}`
  File.write(path, output)

  sleep 0.1
end

puts "✅ Done"
