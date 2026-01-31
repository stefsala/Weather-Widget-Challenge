# Weather Widget Challenge

Un semplice widget meteo realizzato con HTML, CSS e JavaScript.

Viene fornito un URL contenente l'endpoint dell'api, assieme ai parametri per definire i tipi di dati da ricevere.

I dati vengono poi parsati e rappresentati su 3 viste principali.

### Oggi
![Schermata oggi](<imgs/Screenshot 2026-01-31 alle 19.46.03.png>)
Questa schermata fornisce lo stato del meteo corrente.

### Nelle prossime ore
![Schermata "nelle prossime ore"](<imgs/Screenshot 2026-01-31 alle 19.52.26.png>)
Questa schermata fornisce un'overview del meteo nelle prossime 5 ore.

### Nei prossimi giorni
![Schermata "nei prossimi giorni"](<imgs/Screenshot 2026-01-31 alle 19.44.29.png>)
Questa schermata fornisce un'overview del meteo nei prossimi 5 giorni.

## Il Codice
Il codice principalmente utilizza una chiamata api a [open-meteo](open-meteo.com) per ricevere i dati metereologici di un dato punto gps (indicato da latitudine e longitudine fissi). Ho dato per scontato che, essendo legato ad una pagina di un'attività, la località della stessa sia presente in un database e sia così possibile modificarla con quei dati.

La chiamata viene effettuata nella funzione `getMeteo()` con in input l'endpoint ed i suoi parametri. L'output viene registrato nella costante `meteoData`

### `parseData()`
La funzione `parseData()` utilizza il json presente in `meteoData` per allestire le tre viste. Le viste sono gestite tramite uno `switch-case`. La vista con valore 0 è la principale, la 1 è quella per le ore, mentre la 2 sono i giorni.

### `formTemplate...()`
Le funzioni `formTemplateHourly()` e `formTemplateDaily()` si occupano di costruire la vista per le due viste gemelle. Entrambe usano `templateCasella()` come base per popolare il widget di elementi simili.

### `meteoIcon()`
Questa funzione associa il *wmo code* all'icona che lo rappresenta (la tabella di conversione per i codici e la loro interpretazione è presente[qui](https://open-meteo.com/en/docs#weather_variable_documentation).

Il valore che verrà utilizzato viene gestito dall'oggetto `weatherIcon`.

### Dinamiche
L'aggiornamento dei dati viene fatto al caricamento della pagina, le viste invece vengono create (in base al numero di `phase`) al caricamento e ad ogni evento `onClick` e `touch[start,end]` sulla `mainDiv`.