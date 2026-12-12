/* 委託表單的收件網址。換成 FormSubmit 隨機別名時，只改下一行。
 * ご依頼フォームの送信先。ランダム別名に変えるときは次の1行だけ。 */
var FORM_ENDPOINT = "https://formsubmit.co/hakushew@gmail.com";

(function () {
  "use strict";

  var scriptEl = document.currentScript;
  var lang = document.documentElement.lang || "ja";
  var rootUrl = new URL("../", scriptEl.src);

  function pick(value) {
    if (value == null) return "";
    if (typeof value === "string") return value;
    if (value[lang]) return value[lang];
    return value.ja || "";
  }

  function abs(path) {
    return new URL(path, rootUrl).href;
  }

  function resolveSrcset(srcset) {
    if (!srcset) return "";
    return srcset.split(",").map(function (part) {
      var bits = part.trim().split(/\s+/);
      if (!bits[0]) return "";
      bits[0] = abs(bits[0]);
      return bits.join(" ");
    }).filter(Boolean).join(", ");
  }

  var worksRoot = document.querySelector("[data-works]");
  if (worksRoot) {
    var emptyLabel = worksRoot.getAttribute("data-empty-label") || "";
    var sizeLabel = worksRoot.getAttribute("data-size-label") || "";
    var techniqueLabel = worksRoot.getAttribute("data-technique-label") || "";

    fetch(abs("data/works.json"), { cache: "no-cache" })
      .then(function (res) {
        if (!res.ok) throw new Error(String(res.status));
        return res.json();
      })
      .then(function (works) {
        if (!Array.isArray(works)) throw new Error("format");
        worksRoot.replaceChildren();
        if (!works.length) {
          var empty = document.createElement("p");
          empty.className = "notice";
          empty.textContent = worksRoot.getAttribute("data-empty-list") || "";
          worksRoot.appendChild(empty);
          return;
        }
        works.forEach(function (work, index) {
          worksRoot.appendChild(renderWork(work, index === 0));
        });
      })
      .catch(function () {
        var note = document.createElement("p");
        note.className = "notice";
        note.textContent = worksRoot.getAttribute("data-error") || "";
        worksRoot.replaceChildren(note);
      });
  }

  function renderWork(work, isFirst) {
    var article = document.createElement("article");
    article.className = "work";
    if (work.id && /^[A-Za-z0-9_-]+$/.test(work.id)) article.id = work.id;

    var figures = document.createElement("div");
    figures.className = "work-figures";
    var images = (work.images || []).filter(function (img) {
      return img && img.src;
    });
    if (!images.length) {
      var frame = document.createElement("p");
      frame.className = "frame";
      frame.textContent = emptyLabel;
      figures.appendChild(frame);
    } else {
      images.forEach(function (img, imageIndex) {
        figures.appendChild(renderPicture(img, work, isFirst && imageIndex === 0));
      });
    }
    article.appendChild(figures);

    var title = document.createElement("h2");
    title.className = "work-title";
    title.textContent = pick(work.title);
    article.appendChild(title);
    var size = pick(work.size);
    if (size) article.appendChild(metaLine(sizeLabel, size));
    var technique = pick(work.technique);
    if (technique) article.appendChild(metaLine(techniqueLabel, technique));

    var description = pick(work.description);
    if (description) {
      var desc = document.createElement("p");
      desc.className = "work-desc";
      desc.textContent = description;
      article.appendChild(desc);
    }
    return article;
  }

  function metaLine(label, value) {
    var line = document.createElement("p");
    line.className = "work-meta";
    var name = document.createElement("span");
    name.textContent = label;
    line.appendChild(name);
    line.appendChild(document.createTextNode(value));
    return line;
  }

  function renderPicture(img, work, eager) {
    var picture = document.createElement("picture");
    var webpSrcset = resolveSrcset(img.srcset && img.srcset.webp);
    if (!webpSrcset && img.webp) webpSrcset = abs(img.webp);
    if (webpSrcset) {
      var source = document.createElement("source");
      source.type = "image/webp";
      source.srcset = webpSrcset;
      source.sizes = "(min-width: 720px) 42rem, calc(100vw - 3rem)";
      picture.appendChild(source);
    }

    var el = document.createElement("img");
    el.src = abs(img.src);
    var jpgSrcset = resolveSrcset(img.srcset && img.srcset.jpg);
    if (jpgSrcset) el.srcset = jpgSrcset;
    el.sizes = "(min-width: 720px) 42rem, calc(100vw - 3rem)";
    el.alt = pick(img.alt) || pick(work.title);
    el.loading = eager ? "eager" : "lazy";
    el.decoding = "async";
    if (img.width && img.height) {
      el.width = img.width;
      el.height = img.height;
    }
    picture.appendChild(el);
    return picture;
  }

  var form = document.querySelector("form[data-commission]");
  if (form) {
    form.action = FORM_ENDPOINT;
    var next = form.querySelector('input[name="_next"]');
    if (next) next.value = new URL("thanks.html", window.location.href).href;
    form.addEventListener("submit", function () {
      var email = form.querySelector('input[name="email"]');
      var reply = form.querySelector('input[name="_replyto"]');
      if (email && reply) reply.value = email.value;
    });
  }
})();
