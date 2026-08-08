import { ThemeToggle } from "./Theme-toggle.js";

export class DetailGame {
  gameDetails = [];

  constructor() {
    this.init();
  }

  init() {
    const urlParams = new URLSearchParams(window.location.search);
    if (!urlParams) return;

    this.getGameDetails(urlParams.get("gameId"));
  }

  async getGameDetails(gameId) {
    try {
      const response = await fetch(
        `https://www.freetogame.com/api/game?id=${gameId}`,
      );

      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();
      this.gameDetails.push(result);
      this.renderGameDetails();
    } catch (error) {
      console.error("Error initializing the application:", error);
    }
  }

  renderGameDetails() {
    const container = document.getElementById("aboutGame");
    const game = this.gameDetails[0];

    const HTML = `<div class="container container__about-game">
          <div class="about-game__poster" aria-label="Постер игры: ${game.title}">
            <img
              src="${game.thumbnail}"
              alt="Постер игры: ${game.title}"
            />
          </div>
          <div class="about-game__info">
            <div class="about-game__info-top">
              <h2
                class="about-game__title"
                aria-label="Название игры: ${game.title}"
              >
                ${game.title}
              </h2>
              <span class="about-game__status" aria-label="Статус: ${game.status}">
                ${game.status}
              </span>
            </div>

            <div class="about-game__tags">
              <ul class="tags-list">
                <li class="tags-list__item" aria-label="Жанр: ${game.genre}">
                  <span class="game-tag">${game.genre}</span>
                </li>
                <li class="tags-list__item" aria-label="Платформа: ${game.platform}">
                  <span class="game-tag">${game.platform}</span>
                </li>
              </ul>
              <div
                class="about-game__rating"
                aria-label="Разработчик: ${game.developer}"
              >
                ${game.developer}
              </div>
            </div>

            <p class="about-game__description">
              ${game.description}
            </p>
          </div>
          <div class="about-game__info-bottom">
            <ul class="about-game__info-list">
              <li class="about-game__info-item">
                <label class="about-game__info-label">Издатель</label>
                <span class="about-game__info-value">${game.publisher}</span>
              </li>
              <li class="about-game__info-item">
                <label class="about-game__info-label">Дата выхода</label>
                <span class="about-game__info-value">${game.release_date}</span>
              </li>
              <li class="about-game__info-item">
                <label class="about-game__info-label">ID игры</label>
                <span class="about-game__info-value">${game.id}</span>
              </li>
            </ul>
          </div>
          ${
            game.minimum_system_requirements
              ? `<div class="about-game__system-requirements">
            <button id="btnSystemRequirements" class="system-requirements__header">
              <svg id="btnSystemRequirementsIcon" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 16L12 9L19 16" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              Минимальные системные требования
            </button>
            <ul id="containerRequirements" class="system-requirements__list">
              <li class="system-requirements__item">
                <span class="system-requirements__item-label">OC</span>
                <span class="system-requirements__item-value"
                  >${game.minimum_system_requirements.os ?? "неизвестно"}</span
                >
              </li>
              <li class="system-requirements__item">
                <span class="system-requirements__item-label">Процессор</span>
                <span class="system-requirements__item-value"
                  >${game.minimum_system_requirements.processor ?? "неизвестно"}</span
                >
              </li>
              <li class="system-requirements__item">
                <span class="system-requirements__item-label">Память</span>
                <span class="system-requirements__item-value"
                  >${game.minimum_system_requirements.memory ?? "неизвестно"}</span
                >
              </li>
              <li class="system-requirements__item">
                <span class="system-requirements__item-label">Видеокарта</span>
                <span class="system-requirements__item-value"
                  >${game.minimum_system_requirements.graphics ?? "неизвестно"}</span
                >
              </li>
              <li class="system-requirements__item">
                <span class="system-requirements__item-label">Место на диске</span>
                <span class="system-requirements__item-value"
                  >${game.minimum_system_requirements.storage ?? "неизвестно"}</span
                >
              </li>
            </ul>
          </div>`
              : ""
          }
          <div class="about-game__screenshots">
            <h2 class="about-game__screenshots-title">Скриншоты</h2>
            <ul class="about-game__screenshots-list">
              ${game.screenshots
                .map(
                  (screenshot) => `
              <li class="about-game__screenshots-item">
                <img
                  src="${screenshot.image}"
                  alt=""
                />
              </li>`,
                )
                .join("")}
            </ul>
          </div>
        </div>`;

    container.innerHTML = HTML;
    const toggleBtn = document.getElementById("btnSystemRequirements");
    const containerRequirements = document.getElementById(
      "containerRequirements",
    );

    containerRequirements.classList.toggle("open");

    toggleBtn.addEventListener("click", () =>
      this.toggleBtnSystemRequirements(containerRequirements),
    );
  }

  toggleBtnSystemRequirements(container) {
    const btn = document.getElementById("btnSystemRequirementsIcon");
    if (container.style.display === "none") {
      container.style.display = "block";
      btn.style.transform = "scaleY(1)";
    } else {
      container.style.display = "none";
      btn.style.transform = "scaleY(-1)";
    }
  }
}

const themeToggle = new ThemeToggle();
const detailGame = new DetailGame();
