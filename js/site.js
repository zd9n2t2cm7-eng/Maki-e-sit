/* 委託表單的收件網址。換成 FormSubmit 隨機別名時，只改下一行。
 * ご依頼フォームの送信先。ランダム別名に変えるときは次の1行だけ。 */
var FORM_ENDPOINT = "https://formsubmit.co/663db47f150824a9965f0eea989ba9ca";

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
    var prevLabel = worksRoot.getAttribute("data-prev-label") || "前の写真";
    var nextLabel = worksRoot.getAttribute("data-next-label") || "次の写真";
    var photoLabel = worksRoot.getAttribute("data-photo-label") || "写真 {n}";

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
    } else if (images.length === 1) {
      figures.appendChild(renderPicture(images[0], work, isFirst));
    } else {
      figures.appendChild(renderFilm(images, work, isFirst));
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

  function renderFilm(images, work, isFirst) {
    var strip = document.createElement("div");
    strip.className = "film";
    strip.tabIndex = 0;
    strip.setAttribute("aria-label", pick(work.title));

    var slides = images.map(function (img, imageIndex) {
      var picture = renderPicture(img, work, isFirst && imageIndex === 0);
      strip.appendChild(picture);
      return picture;
    });

    var controls = document.createElement("div");
    controls.className = "film-controls";
    var prev = arrowButton(prevLabel);
    var next = arrowButton(nextLabel);
    prev.textContent = "‹";
    next.textContent = "›";
    var dots = document.createElement("div");
    dots.className = "film-dots";
    var dotButtons = slides.map(function (_, imageIndex) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.className = "film-dot";
      dot.setAttribute("aria-label", photoLabel.replace("{n}", String(imageIndex + 1)));
      dot.addEventListener("click", function () {
        go(imageIndex);
      });
      dots.appendChild(dot);
      return dot;
    });
    prev.addEventListener("click", function () {
      go(current() - 1);
    });
    next.addEventListener("click", function () {
      go(current() + 1);
    });
    controls.appendChild(prev);
    controls.appendChild(dots);
    controls.appendChild(next);

    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function current() {
      if (!(strip.clientWidth > 0)) return 0;
      var index = Math.round(strip.scrollLeft / strip.clientWidth);
      return Math.max(0, Math.min(slides.length - 1, index));
    }

    function go(index) {
      var nextIndex = Math.max(0, Math.min(slides.length - 1, index));
      if (!(strip.clientWidth > 0)) return;
      strip.scrollTo({
        left: nextIndex * strip.clientWidth,
        behavior: reduceMotion ? "auto" : "smooth"
      });
    }

    function syncIndicators() {
      var index = current();
      prev.disabled = index === 0;
      next.disabled = index === slides.length - 1;
      dotButtons.forEach(function (dot, imageIndex) {
        if (imageIndex === index) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
    }

    function syncHeight() {
      var height = slides[current()].offsetHeight;
      if (height) strip.style.height = height + "px";
    }

    var touching = false;

    function settled() {
      syncIndicators();
      syncHeight();
      if (drag || touching || !(strip.clientWidth > 0)) return;
      var boundary = current() * strip.clientWidth;
      if (Math.abs(strip.scrollLeft - boundary) > 1) {
        strip.scrollTo({
          left: boundary,
          behavior: reduceMotion ? "auto" : "smooth"
        });
      }
    }

    var settleTimer = 0;
    function scheduleSettle() {
      clearTimeout(settleTimer);
      settleTimer = setTimeout(settled, 150);
    }
    strip.addEventListener("scroll", function () {
      syncIndicators();
      scheduleSettle();
    }, { passive: true });
    strip.addEventListener("scrollend", settled);
    strip.addEventListener("touchstart", function () {
      touching = true;
    }, { passive: true });
    function endTouch() {
      touching = false;
      scheduleSettle();
    }
    strip.addEventListener("touchend", endTouch, { passive: true });
    strip.addEventListener("touchcancel", endTouch, { passive: true });

    var wheelAcc = 0;
    var wheelLocked = false;
    var wheelTimer = 0;
    strip.addEventListener("wheel", function (event) {
      var dx = event.deltaX;
      var dy = event.deltaY;
      if (event.deltaMode === 1) {
        dx *= 16;
        dy *= 16;
      } else if (event.deltaMode === 2) {
        dx *= strip.clientWidth || window.innerWidth;
        dy *= window.innerHeight;
      }
      var horizontal = Math.abs(dx) > Math.abs(dy);
      if (!horizontal && event.shiftKey && dy !== 0) {
        horizontal = true;
        dx = dy;
      }
      if (!horizontal) return;
      event.preventDefault();
      clearTimeout(wheelTimer);
      wheelTimer = setTimeout(function () {
        wheelLocked = false;
        wheelAcc = 0;
      }, 250);
      if (wheelLocked) return;
      wheelAcc += dx;
      if (Math.abs(wheelAcc) < 30) return;
      wheelLocked = true;
      go(current() + (wheelAcc > 0 ? 1 : -1));
      wheelAcc = 0;
    }, { passive: false });
    strip.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        go(current() + 1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        go(current() - 1);
      }
    });
    window.addEventListener("resize", settled);
    slides.forEach(function (slide) {
      var image = slide.querySelector("img");
      if (!image) return;
      image.draggable = false;
      image.addEventListener("load", scheduleSettle);
    });

    var drag = null;
    strip.addEventListener("pointerdown", function (event) {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      drag = {
        id: event.pointerId,
        x: event.clientX,
        left: strip.scrollLeft,
        index: current()
      };
      strip.style.scrollSnapType = "none";
      try {
        strip.setPointerCapture(event.pointerId);
      } catch (err) {
        /* Capture is optional; the drag still tracks while the pointer stays on the strip. */
      }
    });
    strip.addEventListener("pointermove", function (event) {
      if (!drag || event.pointerId !== drag.id) return;
      strip.scrollLeft = drag.left - (event.clientX - drag.x);
    });
    function endDrag(event) {
      if (!drag || event.pointerId !== drag.id) return;
      var dx = event.clientX - drag.x;
      var startIndex = drag.index;
      drag = null;
      strip.style.scrollSnapType = "";
      if (Math.abs(dx) >= 40) go(startIndex + (dx < 0 ? 1 : -1));
      else go(startIndex);
    }
    strip.addEventListener("pointerup", endDrag);
    strip.addEventListener("pointercancel", endDrag);
    requestAnimationFrame(settled);

    var wrap = document.createElement("div");
    wrap.appendChild(strip);
    wrap.appendChild(controls);
    return wrap;
  }

  function arrowButton(label) {
    var button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", label);
    return button;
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
