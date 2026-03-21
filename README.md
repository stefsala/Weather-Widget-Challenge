# Weather Widget Challenge

Un semplice widget meteo realizzato con HTML, CSS e JavaScript.

Viene fornito un URL contenente l'endpoint dell'api, assieme ai parametri per definire i tipi di dati da ricevere.

I dati vengono poi parsati e rappresentati su 3 viste principali, navigabili tramite swipe.

### Oggi
![Schermata oggi](<imgs/MainView.png>)
Questa schermata fornisce lo stato del meteo corrente.

### Nelle prossime ore
![Schermata "nelle prossime ore"](<imgs/HourlyView.png>)
Questa schermata fornisce un'overview del meteo nelle prossime 5 ore.

### Nei prossimi giorni
![Schermata "nei prossimi giorni"](<imgs/DailyView.png>)
Questa schermata fornisce un'overview del meteo nei prossimi 5 giorni.

## Il Codice
Il codice principalmente utilizza una chiamata api a [open-meteo](open-meteo.com) per ricevere i dati metereologici di un dato punto gps (indicato da latitudine e longitudine fissi). Ho dato per scontato che, essendo legato ad una pagina di un'attività, la località della stessa sia presente in un database e sia così possibile modificarla con quei dati.

La chiamata viene effettuata nella funzione `getMeteo()` con in input l'endpoint ed i suoi parametri. L'output viene registrato nella variabile `meteoData`.

### `renderSlides()`
Le tre viste vengono costruite tutte insieme al momento del caricamento (o al cambio di città) e inserite in altrettante `div.slide` dentro un `#slides-wrapper`. La navigazione tra le slide avviene spostando il wrapper orizzontalmente tramite `transform: translateX()`.

Le tre funzioni `buildToday()`, `buildHourly()` e `buildDaily()` si occupano di costruire il contenuto HTML di ciascuna vista, delegando la parte ripetitiva a `formTemplateHourly()` e `formTemplateDaily()`.

### `goToSlide()`
Gestisce la navigazione tra le viste: aggiorna la variabile `phase`, applica la trasformazione CSS al wrapper e aggiorna l'indicatore a punti tramite `updateIndicator()`.

La navigazione può avvenire tramite swipe (touch e mouse) grazie ai pointer events registrati su `#mainDiv`.

### `formTemplate...()`
Le funzioni `formTemplateHourly()` e `formTemplateDaily()` si occupano di costruire le due viste gemelle. Entrambe usano `templateCasella()` come base per popolare il widget di elementi simili.

### `meteoIcon()`
Questa funzione associa il *wmo code* all'icona che lo rappresenta (la tabella di conversione per i codici e la loro interpretazione è presente [qui](https://open-meteo.com/en/docs#weather_variable_documentation)).

Il valore che verrà utilizzato viene gestito dall'oggetto `weatherIcon`.

### Dinamiche
L'aggiornamento dei dati viene fatto al caricamento della pagina, con valore di default "Busto Arsizio", ed alla selezione della città mediante l'apposita ricerca. La ricerca può essere avviata sia tramite il pulsante che premendo Invio. Selezionando una città dalla lista, tutte e tre le slide vengono aggiornate e il widget torna alla prima vista.