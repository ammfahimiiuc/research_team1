# [Your Research Team Name] — Website

একটা multi-page static website, GitHub Pages-এ ফ্রি হোস্ট করা যাবে। প্রতিটা সেকশন (Publications, Datasets, Team...) এখন **আলাদা `.html` পেজ** — navbar-এ ক্লিক দিলে সত্যিকারের নতুন পেজে চলে যাবে, শুধু scroll হবে না। কোনো backend/database লাগবে না।

## ফাইল স্ট্রাকচার

```
research-team-site/
├── index.html          ← Home (hero + About)
├── publications.html   ← Publications
├── datasets.html       ← Datasets
├── resources.html      ← Code & Figures
├── videos.html         ← Project Walkthroughs
├── achievements.html   ← Achievements
├── team.html           ← Team
├── contact.html        ← Contact
├── style.css           ← ডিজাইন (সব পেজ শেয়ার করে)
├── data.js             ← ★ আপনার আসল কন্টেন্ট এখানে বসাবেন
└── README.md
```

## ১. আপনার কন্টেন্ট বসান

শুধু **`data.js`** ফাইলটা খুলুন। উপরের দিকে ৬টা array আছে — এগুলোর data থেকেই `publications.html`, `datasets.html`, `resources.html`, `videos.html`, `achievements.html`, `team.html` পেজগুলো automatically তৈরি হয়। তাই এই একটা ফাইল এডিট করলেই সবকটা পেজ update হয়ে যাবে:

1. `PUBLICATIONS` — পেপারের title, venue, year, ও Google Scholar link
2. `DATASETS` — dataset-এর নাম, বিবরণ, ও একাধিক mirror link (kaggle/mendeley/github)
3. `RESOURCES` — প্রতি পেপারের কোড/ফিগার, GitHub repo link
4. `VIDEOS` — প্রতি প্রজেক্টের YouTube link
5. `ACHIEVEMENTS` — অর্জন ও তার LinkedIn post link
6. `TEAM` — role অনুযায়ী গ্রুপ করা member লিস্ট, প্রত্যেকের LinkedIn link

প্রতিটা array-তে একটা placeholder example দেওয়া আছে — সেটা copy করে আপনার real তথ্য দিয়ে বদলে ফেলুন, এবং যতগুলো লাগবে তত entry যোগ করুন (বা কমান)।

`index.html`, `publications.html` ইত্যাদি বা `style.css`-এ হাত না দিলেও চলবে।

### Team member-দের ছবি (optional)
ডিফল্ট অবস্থায় প্রতিটা member-এর জন্য initials-সহ একটা গোল avatar দেখাবে। আসল ছবি ব্যবহার করতে চাইলে:
1. ছবিগুলো এই ফোল্ডারে রাখুন (যেমন `team/rafi.jpg`)
2. `data.js`-এ সেই member-এর `photo: null` কে `photo: "team/rafi.jpg"` করে দিন

### টিমের নাম বদলানো
সবগুলো পেজে হেডারে `[Your Team Name]` এবং টাইটেলে `[Your Research Team Name]` বসানো আছে — প্রতিটা `.html` ফাইলে Find & Replace করে একবারে বদলে ফেলতে পারেন।

## ২. নতুন পেজ যোগ করতে চাইলে

এই কাঠামোয় প্রতিটা পেজ স্বতন্ত্র `.html` ফাইল, তাই কোনো নতুন পেজ (যেমন "News" বা "Blog") যোগ করতে চাইলে বিদ্যমান কোনো পেজ (যেমন `contact.html`) copy করে নতুন নাম দিন, ভেতরের কন্টেন্ট বদলান, এবং **প্রতিটা পেজের** `<nav class="site-nav">`-এ একটা নতুন `<a href="news.html">News</a>` লিংক যোগ করুন (৮টা ফাইলেই, যাতে navbar সব জায়গায় এক থাকে)।

## ৩. লোকালি প্রিভিউ দেখুন (optional)

`index.html` ফাইলটা সরাসরি ব্রাউজারে খুললেই প্রিভিউ দেখা যাবে। পেজের মধ্যে navbar-এ ক্লিক করলে সত্যিই আলাদা `.html` ফাইলে চলে যাবে।

## ৪. GitHub Pages-এ পাবলিশ করুন

1. GitHub-এ একটা নতুন repository তৈরি করুন (যেমন `research-team-site`)
2. এই সবগুলো ফাইল (৮টা `.html`, `style.css`, `data.js`, `README.md`) সেই repository-তে upload করুন
   - GitHub-এর web UI থেকে "Add file → Upload files" দিয়েও করা যায়, `git` command লাগবে না
3. Repository-এর **Settings → Pages**-এ যান
4. "Source" থেকে **Deploy from a branch** সিলেক্ট করুন, branch = `main`, folder = `/ (root)` দিয়ে **Save** করুন
5. কিছুক্ষণের মধ্যে সাইটটা এই ঠিকানায় লাইভ হয়ে যাবে:
   `https://<your-github-username>.github.io/<repository-name>/`

## ৫. পরে আপডেট করতে চাইলে

কন্টেন্ট বদলাতে শুধু `data.js` GitHub-এ গিয়ে এডিট করে commit করলেই (বা re-upload করলেই) সবকটা পেজ আপডেট হয়ে যাবে।

---

### ডিজাইন সম্পর্কে সংক্ষেপে
প্রতিটা পেজের উপরে একটা স্লিম, sticky header থাকে (টিমের নাম + navbar) যা সব পেজে একই — এটাই real multi-page navigation। Home পেজে বড় hero-এর নিচে প্রতিটা সেকশনে যাওয়ার quick-link card আছে। ভেতরের কন্টেন্ট একটা "লেজার/ক্যাটালগ" concept-এ — প্রতিটা পেপার, ডেটাসেট, রিসোর্স bibliography entry-র মতো নম্বর দিয়ে সাজানো, hover/focus করলে ছোট stamp দেখায় লিংকটা কোথায় নিয়ে যাবে (Google Scholar / GitHub / YouTube / LinkedIn)।
