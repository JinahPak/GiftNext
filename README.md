# GiftNext

## Run on your Mac

Open a terminal **in this folder** (the one that contains `server.py` and `index.html`).

```bash
ls server.py requirements.txt
```

If that works:

```bash
python3 -m pip install -r requirements.txt
python3 server.py
```

Then open http://127.0.0.1:8000

If `requirements.txt` is missing, pull the latest code:

```bash
git pull origin main
```

The first time the server starts, it downloads a small pretrained gift-matching model (multilingual MiniLM). That model is not trained inside the app. If it cannot load, gift order falls back to the written rules.

Do **not** use `python3 -m http.server` — gift search, photos, and matching need `server.py`.

## Screenshots
### 1. Home screen and custom holidays
<img width="1920" height="928" alt="image" src="https://github.com/user-attachments/assets/4f2de2fd-0113-4a44-a91d-636af4db2ef8" />

#### Functional. 
The home screen, Up next, lists upcoming holidays with the closest date first. Each row shows the date and days remaining, and Remove hides a holiday the shopper does not need. Add a holiday lets them create a custom day, such as a birthday, with a name, month, day, gift note, and colour. Cancel closes the form.

#### Technical. 
Built-in holidays are Valentine’s Day, Easter, Mother’s Day, Father’s Day, and Christmas. Mother’s Day, Father’s Day, and Easter are calculated from calendar rules each year. Custom holidays and removed holidays are stored in localStorage. The home list is sorted by days remaining so the next gift deadline stays at the top.

### 2. Christmas filters
<img width="1920" height="928" alt="02-christmas-filters" src="https://github.com/user-attachments/assets/a1390a78-0201-4bf6-a027-0ffd21937156" />

#### Functional. 
Before or after browsing, the shopper can say who the gift is for. Relationship, age, interests, and budget are optional chips. Where to look lets them choose a nearby distance, a Canadian postal code, or this device’s location for that holiday only. National stores still appear even when a place is set.

#### Technical. 
These choices live in the in-page draft state and are sent into the recommendation step. Occasion dates such as Christmas (December 25) are calculated in the browser, and the countdown (“In 362 days”) is the number of days until the next occurrence. Location lookup uses OpenStreetMap Nominatim when a postal code or device location is used. Saved people and holiday settings stay in localStorage on this device.

### 3. Christmas gift results
<img width="1920" height="928" alt="03-christmas-results" src="https://github.com/user-attachments/assets/171312e2-6c02-415b-99db-c44217b247f2" />

#### Functional. 
After the shopper opens Christmas and asks for ideas, GiftNext shows a ranked list of real products. Each card includes the photo, price in CAD, product name, retailer, and a short reason such as “Fits this day · Fits the details you gave.” The shopper can open the store page with Buy at Amazon.ca or Buy at Indigo, mark the gift as Already bought, or Skip it. Budget chips stay on the page so the list can be narrowed without starting over.

#### Technical. 
The page is a static HTML/CSS/JS screen served by server.py. Gift ideas come from GET /api/search, which queries Amazon.ca, Best Buy, Indigo, and IKEA. Product photos are loaded through GET /api/image so retailer images can be shown in the browser. Ranking uses the occasion, relationship, age, interests, and notes, then a pretrained multilingual MiniLM model via POST /api/rank. The Christmas theme swaps the page colours and background pattern.

### 4. More Christmas results
<img width="1920" height="928" alt="04-christmas-more-results" src="https://github.com/user-attachments/assets/b0a9ba4c-5267-4418-9716-d79551eb4f94" />

#### Functional. 
The same Christmas search continues below the first row. The shopper can keep scrolling through matching gifts from several Canadian stores, including Best Buy titles mixed with books, toys, and home gifts. Each card still offers a store link and the same save-or-skip actions.

#### Technical. 
Search results are merged and de-duplicated by product URL on the server, then filtered in the browser by budget, age, and skipped items. The grid is responsive CSS: four cards on a wide screen, fewer on a smaller one. Prices are shown before tax, and the footer reminds the shopper to confirm the current price on the store page.

### 5. Live store search
<img width="1920" height="928" alt="05-searching" src="https://github.com/user-attachments/assets/05be065f-d579-4bc2-a3ac-4089dbcb342b" />

#### Functional. 
After Show ideas, GiftNext shows a loading screen for the selected holiday. Here it is Valentine’s Day, with the message “Searching Amazon.ca, Best Buy, Indigo, and IKEA.” The shopper waits on this screen until the live results are ready.

#### Technical. 
The browser calls /api/search on server.py. The Python server fetches the four store searches in parallel, caches recent queries, and returns product name, price, photo, and store URL. Live search runs only while server.py is serving the site.

### 6. Valentine’s Day results
<img width="1920" height="928" alt="06-valentines-results" src="https://github.com/user-attachments/assets/7f0f12b5-92af-4b4c-933b-df67bd0330ab" />

#### Functional. 
The Valentine’s Day search returns a large set of matching gifts, here 302 items, with the best matches first. Cards show jewellery, plush toys, rings, and gift boxes from Best Buy, with CAD prices and buy buttons. The pink Valentine theme makes the holiday obvious while the shopper compares options.

#### Technical. 
The same search, image, and ranking pipeline used for Christmas is reused. The Valentine theme is selected from the holiday id and applied through CSS variables and a background pattern. Result count is the number of products that survived store parsing, price checks, image checks, and the current filters.

### 7. French language and Easter
<img width="1920" height="928" alt="07-easter-french" src="https://github.com/user-attachments/assets/75b25bea-e426-4110-bbac-8cc982184998" />

#### Functional. 
The FR button switches the whole app to French. On this screen the holiday is Pâques, the countdown is in French, and the same gift questions appear as Pour qui?, Lien, Âge, Intérêts, Budget, and Où chercher. The shopper can switch back to English at any time.

#### Technical. 
English and French strings are stored in the front-end copy table in web/app.js. The language choice is saved in localStorage. Easter’s date is computed in the browser, so the countdown stays correct each year. The Easter theme uses its own colours and egg-and-bunny pattern.
