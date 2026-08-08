import { HeaderScroll } from "./Header-scroll.js";
import { ScrollTop } from "./Scroll-top.js";
import { ThemeToggle } from "./Theme-toggle.js";

export class Main {
  #allGames = [];

  async init() {
    const cardList = document.getElementById("cardList");
    if (!cardList) return;
    try {
      const response = await fetch("https://www.freetogame.com/api/games");

      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();

      this.#allGames.push(...result);
      this.showGames(cardList);
    } catch (error) {
      console.error("Error initializing the application:", error);
    }
  }

  showGames(cardList) {
    cardList.innerHTML = this.#allGames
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

const main = new Main();
main.init();
const headerScroll = new HeaderScroll();
const scrollTop = new ScrollTop();
const themeToggle = new ThemeToggle();
