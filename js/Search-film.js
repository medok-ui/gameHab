import { debounceTime, fromEvent, map, switchMap } from "rxjs";

export class SearchFilm {
  allGame = [];
  searchSubscription = null;
  // switchMap - при появлении новых данных ОТМЕНЯЕТ старый незавершенный запрос
  //  и берет только самый свежий. Идеально для живого поиска и автокомплита.

  // concatMap - обрабатывает все запросы строго ПО ОЧЕРЕДИ (последовательно).
  //  Новые данные встают в очередь и ждут, пока полностью завершится предыдущий запрос.

  // mergeMap - обрабатывает все запросы ПАРАЛЛЕЛЬНО (одновременно).
  //  какой быстрее выполнится тот и встанет

  // exhaustMap - берет ПЕРВЫЙ запрос, а все новые ИГНОРИРУЕТ (выбрасывает),
  //  пока текущий не доделается до конца. Идеально для защиты от повторных кликов (кнопка "Оплатить").

  constructor() {
    this.init();
  }

  init() {
    this.searchFilm();
  }

  searchFilm() {
    const searchInput = document.getElementById("searchInput");

    const input$ = fromEvent(searchInput, "input").pipe(
      debounceTime(400),
      map((event) => {
        return event.target.value;
      }),
      switchMap((inputValue) => {
        this.allGame = [];

        return this.getSearchFilm(inputValue);
      }),
    );

    if (this.searchSubscription) {
      this.searchSubscription.unsubscribe();
    }

    this.searchSubscription = input$.subscribe((foundGames) => {
      this.renderSearchFilm(foundGames);
    });
  }

  filteredFilm(inputValue) {
    const games = this.allGame;
    const searchQuery = inputValue.toLowerCase().trim();
    // console.log(...films);
    console.log(inputValue);

    const filterGame = games.filter((game) =>
      game.title.toLowerCase().includes(searchQuery),
    );
    console.log(filterGame);
    return filterGame;
  }

  async getSearchFilm(inputValue) {
    try {
      const response = await fetch("https://www.freetogame.com/api/games");
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();

      this.allGame.push(...result);

      return this.filteredFilm(inputValue);
      //   return response;
    } catch (err) {
      console.error("Произошла ошибка при загрузке фильмов:", err);
    }
  }

  renderSearchFilm(foundGames) {
    const cardList = document.getElementById("cardList");
    cardList.innerHTML = foundGames
      .map(
        (game) => `
          <li class="card-item">
            <a class="card-link" href="./detail-game.html?gameId=${game.id}" aria-label="Перейти к подробной информации о игре: ${game.title}">
              <article class="card-game" aria-label="Игра: ${game.title}">
                <div class="card-game__poster">
                  <img src="${game.thumbnail}" alt="${game.title}" />
                </div>
                <div class="card-game__info">
                  <div class="card-game__info-top">
                    <h3 class="card-game__title">${game.title}</h3>
                    <span class="card-game__date-release" aria-label="Дата выхода: ${game.release_date}">
                      ${game.release_date}
                    </span>
                  </div>
                  <span class="card-game__rating" aria-label="Платформа: ${game.platform}">
                    ${game.platform}
                  </span>
                </div>
              </article>
            </a>
          </li>
        `,
      )
      .join("");
  }
}

const searchFilm = new SearchFilm();
