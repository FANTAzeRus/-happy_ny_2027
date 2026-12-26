/* ======================================================================
   «С Новым Годом КОНСИСТ!» — интерактивная 3D-сцена на Three.js.

   Особенности:
   • объёмная трёхстрочная надпись «2027» (helvetiker bold), «МЕДТЕХ»
     и «КОНСИСТ-ОС» (PT Sans Bold) — оба шрифта лежат рядом с HTML;
   • сцена начинается с вступления: прожекторы погашены, главная ёлка в тени,
     карточек нет; карточки модулей по одной вылетают слева, по кольцу
     в плоскости орбиты занимают свои места, всё время оставаясь развёрнутыми
     по касательной к кольцу и лицом к центру; затем за три секунды проявляются
     видеокарточки — вместе с клипом включаются прожекторы и вся анимация сцены;
   • после вылета карточек модулей поверх ёлки появляется большая кнопка
     «НАЧИНАЕМ»: клик включает звук, запускает клип и начинает проявление сцены;
   • вокруг сцены вращается 3D-карусель светлых «жидких» стеклянных карточек
	   с иконками и названиями модулей «КОНСИСТ-ОС»; карточки с клипом
	   чередуются с модульными через одну; видеокарточка с лицевой стороны
	   показывает клип, а с оборотной — тот же клип в сепии;
	   карточки повёрнуты лицом к центру;
   • клик по карточке модуля переворачивает её, как в Memory: на обороте
     на две секунды появляется «С Новым 2027 годом!», затем карточка
     возвращается лицевой стороной; видеокарточка переворачивается по клику
     в обе стороны: на обороте клип продолжает воспроизводиться через сепию,
     а повторный клик возвращает карточку лицевой стороной;
   • карусель периодически делает короткий плавный разгон вращения;
   • строки «2027 / МЕДТЕХ / КОНСИСТ-ОС» выстроены ёлочкой: каждая верхняя
     строка уже нижней; вокруг ёлочки — спиральная гирлянда из 300 огней,
     сужающаяся кверху, а на верхушке — логотип MEDTECH_ROSATOM; огни мигают
     и меняют цвет в такт клипу;
   • по краю пола стоят нарядные маленькие ёлочки с игрушками, звездой
     и пульсирующими спиральными гирляндами; их число равно числу карточек
     без видео, а высота каждой случайно увеличена на 25–45%;
   • в промежутках между ёлочками стоят сценические прожектора: их лучи
     хаотично меняют направление и по очереди выхватывают то звёздное небо,
     то объёмную надпись на главной ёлочке;
   • в такт ритму маленькие ёлочки подрастают вверх, а главная гирлянда
     пружинисто вытягивается вверх;
   • после запуска сцены издали прилетают реалистичные сани с Дедом Морозом,
     подарками и четвёркой анимированных пятнистых оленей в два ряда
     (сани, Дед Мороз и кинокамера — CC0-модели Grab3D; олени и ёлочки —
     vinish.dev, CC BY 4.0; у оленей клипы Idle, Walk и Run);
     затем они летят над ёлочками по кругу в сторону, противоположную
     видимому вращению сцены,
     и слегка покачиваются влево-вправо;
   • за санями тянется многослойный звёздный след: крупные звёзды, мелкая
     искристая пыль и мягкое сияние; частицы расходятся, меняют тёплый
     цвет на холодный и постепенно гаснут;
   • пол — диско-танцпол из светящейся шахматной плитки; цветные квадраты
     переливаются бегущими волнами и вспыхивают в такт клипу;
   • центральная надпись стоит на приподнятом круглом подиуме: его верх
     повторяет светящуюся плитку пола, а борт отделан тёмным глянцевым
     металлом и холодным ободком;
   • камера на высоте 15–28° над сценой (по умолчанию 20°), полный оборот
     за 60 секунд; стартовый угол поворота сцены — 310°; наклон плавно
     и случайно меняется, приближение
     циклически меняется с 100 до 160% за 15 секунд;
     колесо мыши, щипок и кнопки −/+ позволяют приблизить или отдалить камеру;
     быстрое ручное вращение и наклон сцены продолжаются по инерции
     и плавно затухают;
   • в боковой панели есть ползунки снегопада, общей освещённости
     (лунный и заполняющий свет) и отдельно яркости прожекторов;
   • после старта сцены показатель снега за 20 секунд плавно растёт
     с 3 до 100%; ручное изменение ползунка прерывает этот подъём;
   • надпись и карточки модулей пульсируют в такт клипу, видеокарточки — нет;
   • снежинки — настоящие частицы: летят с ветром, а коснувшись букв,
     пола или подиума — исчезают; сугробы не образуются;
     снегопад покрывает весь пол, кольцо карточек и ещё 10% за наружным
     краем карточек; на буквах снег не накапливается;
   • тени динамические: лунный свет привязан к луне в правом верхнем углу
     кадра, а карта теней пересчитывается каждый кадр — буквы и ёлочки
     отбрасывают подвижные тени;
   • луна — фотографический диск LRO/LROC (NASA SVS, общественное достояние)
     с мягким холодным ореолом;
   • в нижней панели под сценой — счётчик пасхалок: «найдите 8 пасхалок»,
     пока не найдено ни одной, затем «найдено X пасхалок из Y»; после
     последней появляется поздравление с Новым годом;
   • пасхалки: клик по звёздам ёлочек и табличке над главной ёлкой запускает
     залп из двадцати четырёх объёмных салютов: заряды стартуют с кольца
     вокруг танцпола, оставляют поднимающиеся трассеры и разрываются пионами,
     хризантемами, плакучими ивами, кольцами, двухцветными разрывами с
     контрастной сердцевиной и мерцающими искрами — со звуковыми раскатами и
     трёхсекундный звёздный дождь, а каждый второй такой клик
     переключает палитру гирлянды; три клика по луне роняют падающую звезду,
     пять — включают северное сияние и метеорный поток; подарок под ёлкой
      открывается с золотым конфетти и открыткой «С Новым 2027 годом!»; снеговик
     за ёлкой выглядывает со стороны леса, прячется, если смотреть в его
     сторону, и в ответ на клик машет рукой и бросает снежок в экран
     со свистом полёта и ударом в стекло; клик по любому сценическому
     прожектору показывает табличку «Освещение предоставлено
     АО «Концерн Росэнергоатом»» с фотографией атомной станции и логотипом;
     клик по кинокамере на треноге останавливает клип, показывает в окне
     танец и после его окончания возвращает клип с того же места;
     клик по серому полосатому коту на подиуме тоже ставит основной клип на
     паузу и открывает зацикленное видео с котом; окно закрывает только
     пользователь, после чего основной клип продолжает идти с того же места;
   • каждый раз, когда основной клип доходит до отметки 03:12, подряд
     запускаются пять залпов салюта с интервалом 2 секунды;
   • звук салюта — настоящие CC0-записи разрывов и свиста ракет с лёгким
     низкочастотным акцентом; если запись не декодировалась, звучит
     синтезированный запасной вариант;
   • открытие подарка сопровождается голосом «Хо-хо-хо»; звук уважает
     общий выключатель звука у плеера;
   • всё работает офлайн: Three.js, шрифт и код лежат рядом с HTML.
   ====================================================================== */

(function () {
	'use strict';

	const stage = document.getElementById('stage');
	const canvas = document.getElementById('scene');
	const startScreen = document.getElementById('startScreen');
	const startButton = document.getElementById('startButton');
	const fallback = document.getElementById('fallback');
	const fallbackText = document.getElementById('fallbackText');
	const snowRange = document.getElementById('snowRange');
	const snowOutput = document.getElementById('snowValue');
	const lightingRange = document.getElementById('lightingRange');
	const lightingOutput = document.getElementById('lightingValue');
	const spotlightRange = document.getElementById('spotlightRange');
	const spotlightOutput = document.getElementById('spotlightValue');
	const rotationBtn = document.getElementById('toggleRotation');
	const fpsValue = document.getElementById('fpsValue');
	const sceneAngleValue = document.getElementById('sceneAngleValue');
	const zoomInButton = document.getElementById('zoomIn');
	const zoomOutButton = document.getElementById('zoomOut');
	const zoomValue = document.getElementById('zoomValue');
	const moonFlash = document.getElementById('moonFlash');
	const snowSplat = document.getElementById('snowSplat');
	const easterProgress = document.getElementById('easterProgress');
	const easterProgressText = document.getElementById('easterProgressText');
	const lightingPlaque = document.getElementById('lightingPlaque');
	const lightingPlaqueBg = document.getElementById('lightingPlaqueBg');
	const lightingPlaqueLogo = document.getElementById('lightingPlaqueLogo');
	const lightingPlaqueClose = document.getElementById('lightingPlaqueClose');
	const santaDanceDialog = document.getElementById('santaDanceDialog');
	const santaDanceVideo = document.getElementById('santaDanceVideo');
	const santaDanceClose = document.getElementById('santaDanceClose');
	const catVideoDialog = document.getElementById('catVideoDialog');
	const catVideo = document.getElementById('catVideo');
	const catVideoClose = document.getElementById('catVideoClose');

	// Ролик «Танец Деда Мороза» сведён громче основного клипа примерно на
	// 2 LU. Основной клип звучит на TARGET_VOLUME = 0.4 (clip.js), поэтому
	// 0.4 × 10^(−2.03/20) ≈ 0.317. Ставим 0.32 — по восприятию громкость
	// такая же, как у основного клипа.
	const SANTA_DANCE_VOLUME = 0.32;
	if (santaDanceVideo) santaDanceVideo.volume = SANTA_DANCE_VOLUME;

	// У клипа с котом исходная громкость −26.7 LUFS, а у основного клипа —
	// −8.3 LUFS. Основной играет на TARGET_VOLUME = 0.4, то есть примерно
	// на −16.3 LUFS. Дорожка video/cat-monday.mp4 усилена на 10.4 дБ до
	// −16.3 LUFS, поэтому клип кота играет в полную громкость: его
	// эффективный уровень совпадает с основным клипом, а пик остаётся
	// ниже −3.5 dBFS.
	const CAT_VIDEO_VOLUME = 1.0;
	if (catVideo) catVideo.volume = CAT_VIDEO_VOLUME;

	const TAU = Math.PI * 2;
	const DEG = Math.PI / 180;

	// Пасхалки сцены. Счётчик показывает, сколько из них уже найдено.
	const EASTER_EGG_IDS = ['fireworks', 'shooting-star', 'aurora', 'gift', 'snowman', 'lighting', 'camera', 'cat'];
	const foundEasterEggs = new Set();

	function easterEggNoun(count) {
		const mod10 = count % 10;
		const mod100 = count % 100;
		if (mod10 === 1 && mod100 !== 11) {
			return 'пасхалка';
		} else if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) {
			return 'пасхалки';
		}
		return 'пасхалок';
	}

	function renderEasterProgress() {
		if (!easterProgressText) return;
		const total = EASTER_EGG_IDS.length;
		const found = Math.min(total, foundEasterEggs.size);
		const noun = easterEggNoun(found);

		if (found === total) {
			easterProgressText.textContent = 'Все пасхалки найдены! Поздравляю с Новым 2027 годом!';
			if (easterProgress) easterProgress.classList.add('is-complete');
			return;
		}

		easterProgressText.textContent = found === 0
			? 'Сцена интерактивная · найдите ' + total + ' ' + easterEggNoun(total)
			: 'Сцена интерактивная · найдено ' + found + ' ' + noun + ' из ' + total;
		if (easterProgress) easterProgress.classList.remove('is-complete');
	}

	function discoverEasterEgg(id) {
		if (!id || foundEasterEggs.has(id) || EASTER_EGG_IDS.indexOf(id) === -1) return;
		foundEasterEggs.add(id);
		renderEasterProgress();
	}

	function isClickOutsideDialog(event, dialog) {
		const rect = dialog.getBoundingClientRect();
		return (
			event.clientX < rect.left ||
			event.clientX > rect.right ||
			event.clientY < rect.top ||
			event.clientY > rect.bottom
		);
	}

	function openLightingPlaque() {
		if (!lightingPlaque) return;
		if (typeof lightingPlaque.showModal === 'function') {
			if (!lightingPlaque.open) lightingPlaque.showModal();
		} else {
			lightingPlaque.setAttribute('open', '');
		}
	}

	function closeLightingPlaque() {
		if (!lightingPlaque) return;
		if (typeof lightingPlaque.close === 'function') {
			if (lightingPlaque.open) lightingPlaque.close();
		} else {
			lightingPlaque.removeAttribute('open');
		}
	}

	if (lightingPlaqueClose) {
		lightingPlaqueClose.addEventListener('click', closeLightingPlaque);
	}
	if (lightingPlaque) {
		lightingPlaque.addEventListener('click', function (event) {
			if (isClickOutsideDialog(event, lightingPlaque)) closeLightingPlaque();
		});
	}

	function openSantaDanceVideo() {
		if (!santaDanceDialog || !santaDanceVideo) return;
		if (santaDanceDialog.open) return;

		if (window.SnowClip && typeof window.SnowClip.pauseForOverlay === 'function') {
			window.SnowClip.pauseForOverlay();
		}

		try {
			santaDanceVideo.currentTime = 0;
		} catch (error) {
			// До загрузки метаданных позицию можно не выставлять — видео и так
			// начнёт с начала.
		}

		if (typeof santaDanceDialog.showModal === 'function') {
			santaDanceDialog.showModal();
		} else {
			santaDanceDialog.setAttribute('open', '');
		}

		let playing;
		try {
			playing = santaDanceVideo.play();
		} catch (error) {
			playing = null;
			console.warn('Видео с Дедом Морозом не запустилось:', error);
		}
		if (playing && typeof playing.catch === 'function') {
			playing.catch(function (error) {
				console.warn('Видео с Дедом Морозом не запустилось автоматически:', error);
			});
		}
	}

	function closeSantaDanceVideo() {
		if (!santaDanceDialog) return;
		if (santaDanceVideo && !santaDanceVideo.paused) {
			santaDanceVideo.pause();
		}
		if (typeof santaDanceDialog.close === 'function') {
			if (santaDanceDialog.open) santaDanceDialog.close();
		} else if (santaDanceDialog.hasAttribute('open')) {
			santaDanceDialog.removeAttribute('open');
			handleSantaDanceClosed();
		}
	}

	function handleSantaDanceClosed() {
		if (santaDanceVideo && !santaDanceVideo.paused) {
			santaDanceVideo.pause();
		}
		if (window.SnowClip && typeof window.SnowClip.resumeAfterOverlay === 'function') {
			window.SnowClip.resumeAfterOverlay();
		}
	}

	if (santaDanceClose) {
		santaDanceClose.addEventListener('click', closeSantaDanceVideo);
	}
	if (santaDanceDialog) {
		santaDanceDialog.addEventListener('click', function (event) {
			if (isClickOutsideDialog(event, santaDanceDialog)) closeSantaDanceVideo();
		});
		santaDanceDialog.addEventListener('close', handleSantaDanceClosed);
	}
	if (santaDanceVideo) {
		santaDanceVideo.addEventListener('ended', closeSantaDanceVideo);
	}

	// Клип-пасхалка с серым полосатым котом: зациклен, пока пользователь
	// сам не закроет окно. Пока оно открыто, основной клип стоит на паузе,
	// а после закрытия продолжает идти с того же места.
	function openCatVideo() {
		if (!catVideoDialog || !catVideo) return;
		if (catVideoDialog.open) return;

		if (window.SnowClip && typeof window.SnowClip.pauseForOverlay === 'function') {
			window.SnowClip.pauseForOverlay();
		}

		try {
			catVideo.currentTime = 0;
		} catch (error) {
			// До готовности метаданных позиция и так нулевая.
		}

		if (typeof catVideoDialog.showModal === 'function') {
			catVideoDialog.showModal();
		} else {
			catVideoDialog.setAttribute('open', '');
		}

		catVideo.loop = true;
		let playing;
		try {
			playing = catVideo.play();
		} catch (error) {
			playing = null;
			console.warn('Видео с котом не запустилось:', error);
		}
		if (playing && typeof playing.catch === 'function') {
			playing.catch(function (error) {
				console.warn('Видео с котом не запустилось автоматически:', error);
			});
		}
	}

	function closeCatVideo() {
		if (!catVideoDialog) return;
		if (catVideo && !catVideo.paused) catVideo.pause();
		if (typeof catVideoDialog.close === 'function') {
			if (catVideoDialog.open) catVideoDialog.close();
		} else if (catVideoDialog.hasAttribute('open')) {
			catVideoDialog.removeAttribute('open');
			handleCatVideoClosed();
		}
	}

	function handleCatVideoClosed() {
		if (catVideo && !catVideo.paused) catVideo.pause();
		if (window.SnowClip && typeof window.SnowClip.resumeAfterOverlay === 'function') {
			window.SnowClip.resumeAfterOverlay();
		}
	}

	if (catVideoClose) {
		catVideoClose.addEventListener('click', closeCatVideo);
	}
	if (catVideoDialog) {
		catVideoDialog.addEventListener('click', function (event) {
			if (isClickOutsideDialog(event, catVideoDialog)) closeCatVideo();
		});
		catVideoDialog.addEventListener('close', handleCatVideoClosed);
	}

	const CFG = {
		text: '2027',
		middle: 'МЕДТЕХ',
		subtitle: 'КОНСИСТ-ОС',
		// Силуэт ёлочки: верхняя строка самая узкая, нижняя — самая широкая.
		textWidth: 4.8,
		middleWidth: 6.2,
		subtitleWidth: 7.8,
		// Нижние строки по высоте примерно как цифры 2027.
		middleHeightRatio: 0.95,
		subtitleHeightRatio: 0.95,
		// Три строки: 2027 / МЕДТЕХ / КОНСИСТ-ОС.
		textGap: 0.3,
		textBaseY: 0.02,
		// Приподнятый диско-подиум под центральной надписью.
		podiumHeight: 0.64,
		podiumRadius: 5.0,
		podiumCellSize: 0.56,
		podiumInset: 0.34,
		// Гирлянда вокруг ёлочки: ровно 300 огней по спирали.
		garlandLights: 300,
		garlandTurns: 6.5,
		garlandMargin: 0.55,
		garlandDepthScale: 0.62,
		garlandSize: 0.78,
		// Верхний виток уходит выше букв и сужается к логотипу.
		garlandApexHeight: 1.4,
		garlandApexRadius: 0.08,
		// Максимальное растяжение главной гирлянды пружиной.
		garlandSpringMax: 0.24,
		// Маленькие ёлочки по краю пола; их число задаётся ниже — по числу
		// карточек модулей (карточек без видео).
		treeGarlandSize: 0.3,
		// Дополнительная спиральная гирлянда вокруг каждой маленькой ёлочки.
		treeSpiralLights: 96,
		treeSpiralTurns: 4.5,
		// Летающие сани с Дедом Морозом и оленями над маленькими ёлочками.
		sleighOrbitRadius: 7.8,
		sleighHeight: 5.3,
		sleighOrbitSeconds: 16,
		// До старта сцены сани скрыты. После него упряжка прилетает с большего
		// расстояния и высоты, плавно выходя на свой круг.
		sleighArrivalSeconds: 3.4,
		sleighArrivalRadius: 18,
		sleighArrivalHeight: 7.6,
		sleighModelScale: 0.38,
		sleighBobAmplitude: 0.07,
		sleighBobSeconds: 2.6,
		sleighBank: -0.02,
		sleighSwayAmplitude: 0.075,
		sleighSwaySeconds: 3.4,
		// След за санями: крупные звёзды, мелкая искристая пыль и мягкое сияние.
		sleighTrailParticles: 300,
		sleighTrailSpawnRate: 86,
		sleighTrailLifeMin: 1.1,
		sleighTrailLifeMax: 2.0,
		sleighTrailSize: 0.36,
		sleighTrailDustParticles: 520,
		sleighTrailDustSpawnRate: 190,
		sleighTrailDustLifeMin: 0.55,
		sleighTrailDustLifeMax: 1.3,
		sleighTrailDustSize: 0.15,
		sleighTrailAuraParticles: 100,
		sleighTrailAuraSpawnRate: 26,
		sleighTrailAuraLifeMin: 1.4,
		sleighTrailAuraLifeMax: 2.4,
		sleighTrailAuraSize: 0.76,

		// Сценические прожектора в промежутках между маленькими ёлочками.
		// Угол — половина раствора луча; длина в метрах. Лучи по очереди
		// уходят в небо и нацеливаются на объёмную надпись.
		spotlightBeamAngle: 7.4 * DEG,
		// Голова прожектора на укороченной стойке (высота штанги — 1,22 м).
		spotlightHeadY: 1.34,
		spotlightLensOffset: 0.235,
		spotlightBeamLengthSky: 26,
		spotlightBeamTextPad: 0.65,
		spotlightSteerSpeed: 4.4,
		// Держим луч на надписи заметно дольше, а из неба возвращаем быстрее.
		spotlightRetargetTextMin: 2.2,
		spotlightRetargetTextMax: 4.2,
		spotlightRetargetSkyMin: 0.5,
		spotlightRetargetSkyMax: 1.4,
		// 68% перенацеливаний выбирают надпись.
		spotlightSkyShare: 0.32,
		// По надписи всегда бьют минимум два прожектора, максимум — три.
		spotlightMinText: 2,
		spotlightMaxText: 3,
		spotlightSkyWobble: 2.4,
		spotlightTextWobble: 0.48,
		spotlightSkyRadiusMin: 3.0,
		spotlightSkyRadiusMax: 16.0,
		spotlightSkyYMin: 7.8,
		spotlightSkyYMax: 18.0,
		spotlightTextYMin: 1.25,
		spotlightTextYMax: 4.15,
		spotlightTextHalfWidth: 2.6,
		spotlightIntensity: 22,
		spotlightBeamOpacitySky: 0.13,
		spotlightBeamOpacityText: 0.05,
		spotlightColors: [0x59c9ff, 0xff5bcf, 0x80ff75, 0xffbe55, 0x7384ff, 0x44ffe2],

		// Карточки-модули вокруг сцены
		cardTitles: [
			'Медосмотры',
			'Оповещение о заболеваемости',
			'Санатории и курорты',
			'Инфекционные заболевания',
			'Панель руководителя',
			'Карта смен',
		],
		cardRadius: 10.4,
		cardWidth: 4.6,
		cardHeight: 2.3,
		cardDepth: 0.15,
		cardY: 2.15,
		cardCornerRadius: 0.3,
		carouselSeconds: 180,
		// Первая карточка стартует с места, которое после полного оборота
		// станет её собственным: так она проходит ровно один круг.
		carouselStartAngle: 220 * DEG,
		// Короткий цикличный «разгон» карусели.
		carouselBoostCycleSeconds: 16,
		carouselBoostDurationSeconds: 2.4,
		carouselBoostMultiplier: 4.0,
		carouselBoostDelaySeconds: 2.0,
		cardBobAmplitude: 0.075,
		cardBobSeconds: 7.5,
		// Клик по карточке модуля переворачивает её, как в Memory.
		cardFlipSeconds: 0.55,
		cardFlipHoldSeconds: 2.0,

		// Вступление: прожекторы погашены, ёлка в тени, карточек нет.
		// Сначала слева по одной вылетают карточки модулей. Они идут
		// цепочкой с шагом 60°, по кольцу в плоскости орбиты, по часовой
		// стрелке и не больше одного оборота. Первая карточка проходит
		// ровно полный круг; последняя (и весь ряд) встаёт на места ровно
		// в момент завершения этого круга. Карточки сохраняют поворот по
		// касательной; после этого за три секунды проявляются видеокарточки,
		// включаются клип и анимация. Общий свет сцены уже горит заранее.
		intro: {
			// Даём заставке загрузки погаснуть до начала вступления.
			loaderDelaySeconds: 0.8,
			// Вылет карточек ускорен в 3 раза: полный оборот теперь занимает
			// 1.12 с вместо 3.36 с. Задержку, шаг цепочки и посадку уменьшаем
			// одинаково, чтобы сохранить рисунок полёта и зазор 60°.
			cardDelaySeconds: 0.2 / 3,
			cardStaggerSeconds: 0.56 / 3,
			// Карточки идут цепочкой с одинаковой угловой скоростью. Зазор
			// равен шагу модулей на кольце (60°). Поэтому последняя карточка
			// занимает место ровно в тот момент, когда первая завершает
			// полный оборот; каждая карточка делает не больше одного оборота.
			cardOrbitGapDegrees: 60,
			cardSettleSeconds: 0.12 / 3,
			videoRevealSeconds: 3.0,
			// Радиус, с которого карточки влетают на орбиту по её плоскости.
			cardOrbitStartRadius: 19,
		},

		// Камера
		fov: 38,
		orbitSeconds: 60,
		// Стартовый угол поворота сцены в индикаторе «УГОЛ».
		orbitStartAngle: 310 * DEG,
		elevation: 20 * DEG,
		minElevation: 8 * DEG,
		maxElevation: 42 * DEG,
		autoElevationMin: 15 * DEG,
		autoElevationMax: 28 * DEG,
		autoElevationPauseMin: 4.5,
		autoElevationPauseMax: 9.5,
		autoElevationMoveMin: 4.0,
		autoElevationMoveMax: 7.0,
		// 1.4 ускоряет переход наклона на 40%.
		autoElevationSpeedScale: 1.4,
		// Циклическое приближение: 100% → 160% за 15 секунд, затем обратно.
		autoZoomMinPercent: 100,
		autoZoomMaxPercent: 160,
		autoZoomHalfSeconds: 15,
		autoZoomManualHoldSeconds: 3,
		visibleHeight: 10.2,
		visibleWidth: 11.0,
		// Инерция после быстрого ручного вращения сцены.
		orbitInertiaMinSpeed: 0.4,
		orbitInertiaMaxSpeed: 8.0,
		orbitInertiaDecaySeconds: 0.6,
		orbitInertiaStopSpeed: 0.02,
		targetY: 2.9,
		cameraPullback: 1.2,
		minZoom: 0.62,
		maxZoom: 1.45,
		zoomStep: 1.2,
		moonScreenX: 0.79,
		moonScreenY: 0.17,

		// Снежинки
		maxFlakes: 4500,
		defaultSnowPercent: 3,
		// После старта сцены ползунок снегопада плавно доходит до 100%.
		snowRampTarget: 100,
		snowRampSeconds: 20,
		// Ритмическая реакция сцены включается не мгновенно после старта клипа:
		// первые удары ещё не должны давать вспышки света и гирлянд. Сначала
		// выдерживаем паузу, затем плавно подмешиваем пульс к обычной анимации.
		beatIntroHoldSeconds: 2.4,
		beatIntroFadeSeconds: 1.6,
		snowPerFlake: 0.04,
		maxSnowHeight: 0.98,
		// Снегопад шире карточного кольца на 10%.
		snowAreaMargin: 1.1,
		respawnYMin: 7.0,
		respawnYMax: 10.8,
		initialYMin: 0.45,
		initialYMax: 11.0,
		fallSpeedMin: 0.8,
		fallSpeedMax: 1.65,
		snowSizePx: 5.2,

		// Остров
		islandRadius: 7.4,

		// Диско-танцпол: светящаяся плитка с тёмными блестящими швами.
		discoFloorCellSize: 0.66,
		discoFloorInset: 0.42,
	};

	// Число маленьких ёлочек равно числу карточек без видео.
	CFG.treeCount = CFG.cardTitles.length;

	// Снег падает над всем основанием сцены, кольцом карточек и ещё
	// на 10% дальше наружного края карточек.
	const cardRingFootprint = Math.hypot(CFG.cardRadius, CFG.cardWidth / 2) + CFG.cardDepth / 2;
	CFG.spawnRadius = Math.max(CFG.islandRadius, cardRingFootprint) * CFG.snowAreaMargin;
	CFG.snowBoundaryRadius = CFG.spawnRadius * 1.02;

	/* ------------------------------------------------------------------ */
	/* Утилиты                                                             */
	/* ------------------------------------------------------------------ */

	function clamp(value, min, max) {
		return value < min ? min : value > max ? max : value;
	}

	function lerp(a, b, t) {
		return a + (b - a) * t;
	}

	function randRange(min, max) {
		return min + Math.random() * (max - min);
	}

	function smoothFade(value, outer, inner) {
		// 1 внутри [inner], 0 снаружи [outer]
		const t = clamp((outer - value) / (outer - inner), 0, 1);
		return t * t * (3 - 2 * t);
	}

	function smoothStep(edge0, edge1, value) {
		const t = clamp((value - edge0) / (edge1 - edge0), 0, 1);
		return t * t * (3 - 2 * t);
	}

	function smootherStep(value) {
		const t = clamp(value, 0, 1);
		return t * t * t * (t * (t * 6 - 15) + 10);
	}

	function showFallback(message) {
		if (fallbackText && message) fallbackText.textContent = message;
		if (fallback) fallback.classList.add('is-visible');
		if (stage) stage.classList.add('is-ready');
	}

	/* ------------------------------------------------------------------ */
	/* Текстуры                                                            */
	/* ------------------------------------------------------------------ */

	function makeSkyTexture(aspect, moonImage) {
		// На широких экранах небо рисуем крупнее, чтобы лунный диск не мылился.
		const width = aspect >= 1.6 ? 1600 : 1024;
		const height = Math.round(clamp(width / Math.max(0.4, aspect), 256, 1400));
		const sky = document.createElement('canvas');
		sky.width = width;
		sky.height = height;
		const ctx = sky.getContext('2d');

		const background = ctx.createLinearGradient(0, 0, 0, height);
		background.addColorStop(0.0, '#01040a');
		background.addColorStop(0.3, '#051020');
		background.addColorStop(0.58, '#0a1d38');
		background.addColorStop(0.78, '#102e55');
		background.addColorStop(0.9, '#081a31');
		background.addColorStop(1.0, '#030812');
		ctx.fillStyle = background;
		ctx.fillRect(0, 0, width, height);

		// Мягкое голубое свечение у линии горизонта
		const horizon = ctx.createRadialGradient(width * 0.56, height * 0.82, 0, width * 0.56, height * 0.82, width * 0.56);
		horizon.addColorStop(0.0, 'rgba(67, 130, 226, 0.30)');
		horizon.addColorStop(0.45, 'rgba(43, 87, 166, 0.11)');
		horizon.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
		ctx.fillStyle = horizon;
		ctx.fillRect(0, 0, width, height);

		// Далёкое сияние слева
		const nebula = ctx.createRadialGradient(width * 0.22, height * 0.3, 0, width * 0.22, height * 0.3, width * 0.45);
		nebula.addColorStop(0.0, 'rgba(63, 109, 200, 0.16)');
		nebula.addColorStop(0.55, 'rgba(39, 75, 150, 0.05)');
		nebula.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
		ctx.fillStyle = nebula;
		ctx.fillRect(0, 0, width, height);

		// Звёзды. Генератор детерминированный, чтобы рисунок не «прыгал».
		let seed = 0x20270101;
		function random() {
			seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
			return seed / 4294967296;
		}

		const starCount = Math.round(width * height * 0.00034);
		for (let i = 0; i < starCount; i++) {
			const x = random() * width;
			const y = random() * height;
			const radius = Math.pow(random(), 3.0) * 1.8 + 0.25;
			const alpha = 0.08 + random() * 0.5;
			ctx.beginPath();
			ctx.arc(x, y, radius, 0, TAU);
			ctx.fillStyle = 'rgba(204, 228, 255, ' + alpha.toFixed(3) + ')';
			ctx.fill();
		}

		// Луна: фотографический диск LRO/LROC (NASA SVS) с мягким ореолом.
		const moonX = width * CFG.moonScreenX;
		const moonY = height * CFG.moonScreenY;
		const moonR = Math.max(14, width * 0.036);
		const moonHalo = ctx.createRadialGradient(moonX, moonY, moonR * 0.92, moonX, moonY, moonR * 6);
		moonHalo.addColorStop(0.0, 'rgba(232, 245, 255, 0.55)');
		moonHalo.addColorStop(0.12, 'rgba(205, 228, 255, 0.34)');
		moonHalo.addColorStop(0.4, 'rgba(128, 175, 247, 0.10)');
		moonHalo.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
		ctx.fillStyle = moonHalo;
		ctx.fillRect(0, 0, width, height);

		if (moonImage && moonImage.complete && moonImage.naturalWidth > 0) {
			// PNG уже обрезан по диску и имеет прозрачный фон; лёгкое увеличение
			// компенсирует прозрачный запас по краю исходника.
			const moonSize = moonR * 2.06;
			ctx.save();
			ctx.imageSmoothingEnabled = true;
			ctx.imageSmoothingQuality = 'high';
			ctx.drawImage(moonImage, moonX - moonSize / 2, moonY - moonSize / 2, moonSize, moonSize);
			ctx.restore();

			// Тонкий холодный ободок — рассеяние света у лунного лимба.
			const moonLimb = ctx.createRadialGradient(moonX, moonY, moonR * 0.78, moonX, moonY, moonR * 1.08);
			moonLimb.addColorStop(0.0, 'rgba(255, 255, 255, 0)');
			moonLimb.addColorStop(0.72, 'rgba(255, 255, 255, 0)');
			moonLimb.addColorStop(0.92, 'rgba(202, 227, 255, 0.14)');
			moonLimb.addColorStop(1.0, 'rgba(202, 227, 255, 0)');
			ctx.fillStyle = moonLimb;
			ctx.beginPath();
			ctx.arc(moonX, moonY, moonR * 1.08, 0, TAU);
			ctx.fill();
		} else {
			// Запасной вариант, если PNG не загрузился.
			ctx.beginPath();
			ctx.arc(moonX, moonY, moonR, 0, TAU);
			const moon = ctx.createRadialGradient(
				moonX - moonR * 0.35,
				moonY - moonR * 0.35,
				moonR * 0.1,
				moonX,
				moonY,
				moonR
			);
			moon.addColorStop(0.0, 'rgba(255, 255, 255, 0.98)');
			moon.addColorStop(0.65, 'rgba(222, 238, 255, 0.94)');
			moon.addColorStop(1.0, 'rgba(169, 201, 244, 0.86)');
			ctx.fillStyle = moon;
			ctx.fill();
		}

		const texture = new THREE.CanvasTexture(sky);
		texture.encoding = THREE.sRGBEncoding;
		texture.minFilter = THREE.LinearFilter;
		texture.generateMipmaps = false;
		return texture;
	}

	function makeEnvironmentTexture() {
		const width = 1024;
		const height = 512;
		const canvasEnv = document.createElement('canvas');
		canvasEnv.width = width;
		canvasEnv.height = height;
		const ctx = canvasEnv.getContext('2d');

		const gradient = ctx.createLinearGradient(0, 0, 0, height);
		gradient.addColorStop(0.0, '#02050b');
		gradient.addColorStop(0.28, '#0a1a33');
		gradient.addColorStop(0.44, '#4c79b8');
		gradient.addColorStop(0.5, '#d7ebff');
		gradient.addColorStop(0.54, '#355885');
		gradient.addColorStop(0.78, '#0a1729');
		gradient.addColorStop(1.0, '#02050b');
		ctx.fillStyle = gradient;
		ctx.fillRect(0, 0, width, height);

		// Светлое пятно — источник бликов на льду.
		const glow = ctx.createRadialGradient(width * 0.28, height * 0.44, 0, width * 0.28, height * 0.44, height * 0.62);
		glow.addColorStop(0.0, 'rgba(255, 255, 255, 0.98)');
		glow.addColorStop(0.12, 'rgba(216, 237, 255, 0.62)');
		glow.addColorStop(0.48, 'rgba(112, 161, 232, 0.14)');
		glow.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
		ctx.fillStyle = glow;
		ctx.fillRect(0, 0, width, height);

		const coolGlow = ctx.createRadialGradient(width * 0.8, height * 0.42, 0, width * 0.8, height * 0.42, height * 0.5);
		coolGlow.addColorStop(0.0, 'rgba(126, 176, 255, 0.22)');
		coolGlow.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
		ctx.fillStyle = coolGlow;
		ctx.fillRect(0, 0, width, height);

		const texture = new THREE.CanvasTexture(canvasEnv);
		texture.mapping = THREE.EquirectangularReflectionMapping;
		texture.encoding = THREE.sRGBEncoding;
		return texture;
	}

	function makeFlakeTexture() {
		const size = 128;
		const flake = document.createElement('canvas');
		flake.width = size;
		flake.height = size;
		const ctx = flake.getContext('2d');

		// Мягкое ядро
		const core = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size * 0.46);
		core.addColorStop(0.0, 'rgba(255, 255, 255, 1)');
		core.addColorStop(0.2, 'rgba(238, 249, 255, 0.96)');
		core.addColorStop(0.52, 'rgba(205, 234, 255, 0.25)');
		core.addColorStop(1.0, 'rgba(200, 232, 255, 0)');
		ctx.fillStyle = core;
		ctx.beginPath();
		ctx.arc(size / 2, size / 2, size * 0.46, 0, TAU);
		ctx.fill();

		// Шестилучевая снежинка
		ctx.save();
		ctx.translate(size / 2, size / 2);
		ctx.strokeStyle = 'rgba(255, 255, 255, 0.88)';
		ctx.lineWidth = 1.75;
		ctx.lineCap = 'round';
		for (let arm = 0; arm < 6; arm++) {
			ctx.save();
			ctx.rotate((arm * Math.PI) / 3);
			ctx.beginPath();
			ctx.moveTo(0, 0);
			ctx.lineTo(0, -52);
			ctx.moveTo(0, -20);
			ctx.lineTo(-11, -31);
			ctx.moveTo(0, -20);
			ctx.lineTo(11, -31);
			ctx.moveTo(0, -36);
			ctx.lineTo(-8, -44);
			ctx.moveTo(0, -36);
			ctx.lineTo(8, -44);
			ctx.stroke();
			ctx.restore();
		}
		ctx.restore();

		const texture = new THREE.CanvasTexture(flake);
		texture.encoding = THREE.sRGBEncoding;
		texture.minFilter = THREE.LinearFilter;
		texture.generateMipmaps = false;
		return texture;
	}

	function makeGlowTexture() {
		const size = 256;
		const glow = document.createElement('canvas');
		glow.width = size;
		glow.height = size;
		const ctx = glow.getContext('2d');
		const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
		gradient.addColorStop(0.0, 'rgba(255, 255, 255, 1)');
		gradient.addColorStop(0.22, 'rgba(255, 255, 255, 0.5)');
		gradient.addColorStop(0.58, 'rgba(255, 255, 255, 0.1)');
		gradient.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
		ctx.fillStyle = gradient;
		ctx.fillRect(0, 0, size, size);
		const texture = new THREE.CanvasTexture(glow);
		texture.minFilter = THREE.LinearFilter;
		texture.generateMipmaps = false;
		return texture;
	}

	// Пятилучевая звёздочка с мягким ореолом для сказочного следа за санями.
	function makeTrailStarTexture() {
		const size = 128;
		const star = document.createElement('canvas');
		star.width = size;
		star.height = size;
		const ctx = star.getContext('2d');
		const center = size / 2;

		const halo = ctx.createRadialGradient(center, center, 0, center, center, size * 0.49);
		halo.addColorStop(0.0, 'rgba(255, 255, 255, 1)');
		halo.addColorStop(0.16, 'rgba(255, 255, 255, 0.5)');
		halo.addColorStop(0.44, 'rgba(255, 255, 255, 0.12)');
		halo.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
		ctx.fillStyle = halo;
		ctx.fillRect(0, 0, size, size);

		ctx.save();
		ctx.translate(center, center);
		ctx.beginPath();
		const outer = size * 0.37;
		const inner = size * 0.15;
		for (let i = 0; i < 10; i++) {
			const radius = i % 2 === 0 ? outer : inner;
			const angle = -Math.PI / 2 + (i * Math.PI) / 5;
			const x = Math.cos(angle) * radius;
			const y = Math.sin(angle) * radius;
			if (i === 0) ctx.moveTo(x, y);
			else ctx.lineTo(x, y);
		}
		ctx.closePath();
		const fill = ctx.createRadialGradient(0, 0, 0, 0, 0, outer);
		fill.addColorStop(0.0, 'rgba(255, 255, 255, 1)');
		fill.addColorStop(0.58, 'rgba(255, 255, 255, 0.96)');
		fill.addColorStop(1.0, 'rgba(255, 255, 255, 0.84)');
		ctx.fillStyle = fill;
		ctx.fill();
		ctx.restore();

		const texture = new THREE.CanvasTexture(star);
		texture.encoding = THREE.sRGBEncoding;
		texture.minFilter = THREE.LinearFilter;
		texture.generateMipmaps = false;
		return texture;
	}

	// Золотая фольга для конфетти из подарочной коробки.
	function makeConfettiTexture() {
		const size = 64;
		const confetti = document.createElement('canvas');
		confetti.width = size;
		confetti.height = size;
		const ctx = confetti.getContext('2d');
		const center = size / 2;

		const halo = ctx.createRadialGradient(center, center, 0, center, center, size * 0.48);
		halo.addColorStop(0.0, 'rgba(255, 255, 255, 0.8)');
		halo.addColorStop(0.36, 'rgba(255, 246, 214, 0.3)');
		halo.addColorStop(1.0, 'rgba(255, 234, 180, 0)');
		ctx.fillStyle = halo;
		ctx.fillRect(0, 0, size, size);

		ctx.save();
		ctx.translate(center, center);
		ctx.rotate(-Math.PI / 5);
		ctx.fillStyle = 'rgba(255, 255, 255, 1)';
		ctx.beginPath();
		ctx.moveTo(-size * 0.3, -size * 0.12);
		ctx.lineTo(size * 0.3, -size * 0.04);
		ctx.lineTo(size * 0.18, size * 0.13);
		ctx.lineTo(-size * 0.24, size * 0.06);
		ctx.closePath();
		ctx.fill();
		ctx.restore();

		const texture = new THREE.CanvasTexture(confetti);
		texture.encoding = THREE.sRGBEncoding;
		texture.minFilter = THREE.LinearFilter;
		texture.generateMipmaps = false;
		return texture;
	}

	// Колючая искра фейерверка: яркое ядро, мягкий ореол и восемь лучей.
	function makeFireworkTexture() {
		const size = 128;
		const spark = document.createElement('canvas');
		spark.width = size;
		spark.height = size;
		const ctx = spark.getContext('2d');
		const center = size / 2;

		const halo = ctx.createRadialGradient(center, center, 0, center, center, size * 0.49);
		halo.addColorStop(0.0, 'rgba(255, 255, 255, 1)');
		halo.addColorStop(0.16, 'rgba(255, 255, 255, 0.72)');
		halo.addColorStop(0.42, 'rgba(255, 255, 255, 0.18)');
		halo.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
		ctx.fillStyle = halo;
		ctx.fillRect(0, 0, size, size);

		ctx.save();
		ctx.translate(center, center);
		for (let i = 0; i < 8; i++) {
			ctx.save();
			ctx.rotate((i * Math.PI) / 4);
			const length = i % 2 === 0 ? size * 0.46 : size * 0.28;
			const ray = ctx.createLinearGradient(0, 0, 0, -length);
			ray.addColorStop(0.0, 'rgba(255, 255, 255, 0.96)');
			ray.addColorStop(0.55, 'rgba(255, 255, 255, 0.55)');
			ray.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
			ctx.strokeStyle = ray;
			ctx.lineWidth = i % 2 === 0 ? 3.2 : 2.1;
			ctx.lineCap = 'round';
			ctx.beginPath();
			ctx.moveTo(0, 0);
			ctx.lineTo(0, -length);
			ctx.stroke();
			ctx.restore();
		}
		ctx.restore();

		const texture = new THREE.CanvasTexture(spark);
		texture.minFilter = THREE.LinearFilter;
		texture.generateMipmaps = false;
		return texture;
	}

	// Раскалённая искра для объёмного фейерверка: яркое белое ядро с
	// короткими лучами и мягким цветным ореолом вокруг.
	function makeFireworkEmberTexture() {
		const size = 128;
		const ember = document.createElement('canvas');
		ember.width = size;
		ember.height = size;
		const ctx = ember.getContext('2d');
		const center = size / 2;

		const halo = ctx.createRadialGradient(center, center, 0, center, center, size * 0.5);
		halo.addColorStop(0.0, 'rgba(255, 255, 255, 1)');
		halo.addColorStop(0.14, 'rgba(255, 255, 255, 0.94)');
		halo.addColorStop(0.3, 'rgba(255, 255, 255, 0.42)');
		halo.addColorStop(0.58, 'rgba(255, 255, 255, 0.1)');
		halo.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
		ctx.fillStyle = halo;
		ctx.fillRect(0, 0, size, size);

		// Тонкие лучи, как от фотографической диафрагмы: они делают искру
		// живой, но не превращают её в крупную звезду.
		ctx.save();
		ctx.translate(center, center);
		for (let i = 0; i < 4; i++) {
			ctx.save();
			ctx.rotate((i * Math.PI) / 4);
			const ray = ctx.createLinearGradient(0, 0, 0, -size * 0.48);
			ray.addColorStop(0.0, 'rgba(255, 255, 255, 0.8)');
			ray.addColorStop(0.5, 'rgba(255, 255, 255, 0.22)');
			ray.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
			ctx.strokeStyle = ray;
			ctx.lineWidth = 1.6;
			ctx.lineCap = 'round';
			ctx.beginPath();
			ctx.moveTo(0, 0);
			ctx.lineTo(0, -size * 0.48);
			ctx.stroke();
			ctx.restore();
		}
		ctx.restore();

		const texture = new THREE.CanvasTexture(ember);
		texture.minFilter = THREE.LinearFilter;
		texture.generateMipmaps = false;
		return texture;
	}

	// Открытка, которая вылетает из подарочной коробки.
	function makeGiftCardTexture() {
		const width = 640;
		const height = 448;
		const card = document.createElement('canvas');
		card.width = width;
		card.height = height;
		const ctx = card.getContext('2d');

		const background = ctx.createLinearGradient(0, 0, width, height);
		background.addColorStop(0.0, '#041226');
		background.addColorStop(0.5, '#0a2342');
		background.addColorStop(1.0, '#153a62');
		ctx.fillStyle = background;
		ctx.fillRect(0, 0, width, height);

		const centerGlow = ctx.createRadialGradient(
			width * 0.5,
			height * 0.46,
			0,
			width * 0.5,
			height * 0.46,
			width * 0.58
		);
		centerGlow.addColorStop(0.0, 'rgba(92, 174, 255, 0.3)');
		centerGlow.addColorStop(0.55, 'rgba(64, 118, 200, 0.07)');
		centerGlow.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
		ctx.fillStyle = centerGlow;
		ctx.fillRect(0, 0, width, height);

		function drawCardSnowflake(cx, cy, radius, alpha) {
			ctx.save();
			ctx.translate(cx, cy);
			ctx.strokeStyle = 'rgba(183, 224, 255, ' + alpha + ')';
			ctx.lineWidth = 2.2;
			ctx.lineCap = 'round';
			for (let arm = 0; arm < 6; arm++) {
				ctx.save();
				ctx.rotate((arm * Math.PI) / 3);
				ctx.beginPath();
				ctx.moveTo(0, 0);
				ctx.lineTo(0, -radius);
				ctx.moveTo(0, -radius * 0.56);
				ctx.lineTo(-radius * 0.26, -radius * 0.78);
				ctx.moveTo(0, -radius * 0.56);
				ctx.lineTo(radius * 0.26, -radius * 0.78);
				ctx.moveTo(0, -radius * 0.86);
				ctx.lineTo(-radius * 0.18, -radius * 1.02);
				ctx.moveTo(0, -radius * 0.86);
				ctx.lineTo(radius * 0.18, -radius * 1.02);
				ctx.stroke();
				ctx.restore();
			}
			ctx.restore();
		}

		drawCardSnowflake(82, 92, 48, 0.35);
		drawCardSnowflake(570, 74, 38, 0.28);
		drawCardSnowflake(570, 382, 44, 0.28);
		drawCardSnowflake(78, 368, 34, 0.24);

		ctx.strokeStyle = 'rgba(246, 206, 120, 0.94)';
		ctx.lineWidth = 3;
		ctx.strokeRect(22, 22, width - 44, height - 44);
		ctx.strokeStyle = 'rgba(246, 206, 120, 0.32)';
		ctx.lineWidth = 1.5;
		ctx.strokeRect(33, 33, width - 66, height - 66);

		ctx.textAlign = 'center';
		ctx.textBaseline = 'middle';
		ctx.save();
		ctx.shadowColor = 'rgba(255, 211, 128, 0.45)';
		ctx.shadowBlur = 22;

		ctx.fillStyle = '#f7e4b6';
		ctx.font = '600 50px Georgia, "Times New Roman", serif';
		ctx.fillText('С Новым', width / 2, 112);

		const gold = ctx.createLinearGradient(0, 172, 0, 306);
		gold.addColorStop(0.0, '#fff7dc');
		gold.addColorStop(0.48, '#f4cf80');
		gold.addColorStop(1.0, '#c68d32');
		ctx.fillStyle = gold;
		ctx.font = '700 150px Georgia, "Times New Roman", serif';
		ctx.fillText('2027', width / 2, 246);

		ctx.fillStyle = '#f7e4b6';
		ctx.font = '600 54px Georgia, "Times New Roman", serif';
		ctx.fillText('годом!', width / 2, 342);
		ctx.restore();

		const dividerY = height - 62;
		ctx.strokeStyle = 'rgba(246, 206, 120, 0.62)';
		ctx.lineWidth = 2;
		ctx.beginPath();
		ctx.moveTo(width / 2 - 148, dividerY);
		ctx.lineTo(width / 2 - 26, dividerY);
		ctx.moveTo(width / 2 + 26, dividerY);
		ctx.lineTo(width / 2 + 148, dividerY);
		ctx.stroke();

		ctx.save();
		ctx.translate(width / 2, dividerY);
		ctx.fillStyle = '#f6d790';
		ctx.beginPath();
		for (let i = 0; i < 10; i++) {
			const radius = i % 2 === 0 ? 13 : 5.5;
			const angle = -Math.PI / 2 + (i * Math.PI) / 5;
			const x = Math.cos(angle) * radius;
			const y = Math.sin(angle) * radius;
			if (i === 0) ctx.moveTo(x, y);
			else ctx.lineTo(x, y);
		}
		ctx.closePath();
		ctx.fill();
		ctx.restore();

		const texture = new THREE.CanvasTexture(card);
		texture.encoding = THREE.sRGBEncoding;
		texture.minFilter = THREE.LinearFilter;
		texture.generateMipmaps = false;
		return texture;
	}

	/* ------------------------------------------------------------------ */
	/* Верхние грани букв (для скольжения снежинок)                        */
	/* ------------------------------------------------------------------ */

	function buildLetterTopQuery(letterMesh, box) {
		const samples = 400;
		const xMin = box.min.x;
		const xMax = box.max.x;
		const step = (xMax - xMin) / samples;
		const values = new Float32Array(samples + 1);

		const raycaster = new THREE.Raycaster();
		const origin = new THREE.Vector3();
		const down = new THREE.Vector3(0, -1, 0);
		const startY = box.max.y + 2.0;

		// Матрицы буквы должны быть актуальны перед raycast.
		letterMesh.updateMatrixWorld(true);

		for (let i = 0; i <= samples; i++) {
			origin.set(xMin + step * i, startY, 0);
			raycaster.set(origin, down);
			const hits = raycaster.intersectObject(letterMesh, false);
			values[i] = hits.length > 0 ? hits[0].point.y : 0;
		}

		return { xMin, xMax, step, samples, values };
	}

	/* ------------------------------------------------------------------ */
	/* Карточки-модули                                                     */
	/* ------------------------------------------------------------------ */

	const CARD_ACCENTS = ['#1f7fc4', '#3d6fd1', '#178fa8', '#5363cc', '#2476b8', '#1e86ba'];

	const CARD_FONT_STACK =
		'ui-sans-serif, system-ui, -apple-system, "SF Pro Display", "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif';

	function cardRgba(hex, alpha) {
		const value = parseInt(hex.slice(1), 16);
		return 'rgba(' + ((value >> 16) & 255) + ',' + ((value >> 8) & 255) + ',' + (value & 255) + ',' + alpha + ')';
	}

	function traceRoundedRect(ctx, x, y, width, height, radius) {
		const r = Math.min(radius, width / 2, height / 2);
		ctx.beginPath();
		ctx.moveTo(x + r, y);
		ctx.lineTo(x + width - r, y);
		ctx.quadraticCurveTo(x + width, y, x + width, y + r);
		ctx.lineTo(x + width, y + height - r);
		ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
		ctx.lineTo(x + r, y + height);
		ctx.quadraticCurveTo(x, y + height, x, y + height - r);
		ctx.lineTo(x, y + r);
		ctx.quadraticCurveTo(x, y, x + r, y);
		ctx.closePath();
	}

	function wrapCardTitle(ctx, text, maxWidth) {
		const words = text.split(' ');
		const lines = [];
		let line = '';

		for (let i = 0; i < words.length; i++) {
			const word = words[i];
			const candidate = line ? line + ' ' + word : word;
			if (!line || ctx.measureText(candidate).width <= maxWidth) {
				line = candidate;
			} else {
				lines.push(line);
				line = word;
			}
		}
		if (line) lines.push(line);
		return lines;
	}

	function drawCardSnowflake(ctx, cx, cy, radius, color, lineWidth) {
		ctx.save();
		ctx.translate(cx, cy);
		ctx.strokeStyle = color;
		ctx.lineWidth = lineWidth;
		ctx.lineCap = 'round';

		for (let i = 0; i < 6; i++) {
			ctx.rotate(Math.PI / 3);
			ctx.beginPath();
			ctx.moveTo(0, 0);
			ctx.lineTo(0, -radius);
			ctx.moveTo(0, -radius * 0.58);
			ctx.lineTo(radius * 0.23, -radius * 0.82);
			ctx.moveTo(0, -radius * 0.58);
			ctx.lineTo(-radius * 0.23, -radius * 0.82);
			ctx.stroke();
		}
		ctx.restore();
	}

	function drawCardBubble(ctx, cx, cy, radius, accent) {
		const bubble = ctx.createRadialGradient(cx - radius * 0.32, cy - radius * 0.34, radius * 0.06, cx, cy, radius);
		bubble.addColorStop(0, 'rgba(255, 255, 255, 0.68)');
		bubble.addColorStop(0.38, 'rgba(235, 249, 255, 0.28)');
		bubble.addColorStop(0.78, cardRgba(accent, 0.11));
		bubble.addColorStop(1, cardRgba(accent, 0.02));

		ctx.save();
		ctx.fillStyle = bubble;
		ctx.beginPath();
		ctx.arc(cx, cy, radius, 0, TAU);
		ctx.fill();
		ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
		ctx.lineWidth = 1.5;
		ctx.beginPath();
		ctx.arc(cx, cy, radius - 1, Math.PI * 1.02, Math.PI * 1.78);
		ctx.stroke();
		ctx.restore();
	}

	function makeCardTexture(title, index, accent, iconImage) {
		const width = 1024;
		const height = 512;
		const margin = 14;
		const radius = 64;
		const canvas = document.createElement('canvas');
		canvas.width = width;
		canvas.height = height;
		const ctx = canvas.getContext('2d');

		ctx.clearRect(0, 0, width, height);

		// Светлая стеклянная панель.
		traceRoundedRect(ctx, margin, margin, width - margin * 2, height - margin * 2, radius);
		const background = ctx.createLinearGradient(0, 0, width, height);
		background.addColorStop(0, '#f6fcff');
		background.addColorStop(0.3, '#e7f7ff');
		background.addColorStop(0.64, '#cdeeff');
		background.addColorStop(1, '#a6daff');
		ctx.fillStyle = background;
		ctx.fill();

		ctx.save();
		ctx.clip();

		// Верхний белый блик и синее свечение снизу справа.
		const topGlow = ctx.createRadialGradient(170, 40, 0, 170, 40, 680);
		topGlow.addColorStop(0, 'rgba(255, 255, 255, 0.82)');
		topGlow.addColorStop(0.42, 'rgba(255, 255, 255, 0.22)');
		topGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
		ctx.fillStyle = topGlow;
		ctx.fillRect(0, 0, width, height);

		const bottomGlow = ctx.createRadialGradient(810, 520, 0, 810, 520, 580);
		bottomGlow.addColorStop(0, cardRgba(accent, 0.18));
		bottomGlow.addColorStop(1, cardRgba(accent, 0));
		ctx.fillStyle = bottomGlow;
		ctx.fillRect(0, 0, width, height);

		// Волнистая полоса «жидкого стекла» в нижней части.
		ctx.beginPath();
		ctx.moveTo(-80, 382);
		ctx.bezierCurveTo(170, 290, 360, 495, 615, 375);
		ctx.bezierCurveTo(810, 284, 960, 392, 1120, 292);
		ctx.lineTo(1120, 640);
		ctx.lineTo(-80, 640);
		ctx.closePath();
		const wave = ctx.createLinearGradient(0, 260, width, height);
		wave.addColorStop(0, cardRgba(accent, 0.22));
		wave.addColorStop(0.42, 'rgba(146, 213, 255, 0.12)');
		wave.addColorStop(1, 'rgba(255, 255, 255, 0)');
		ctx.fillStyle = wave;
		ctx.fill();

		// Диагональный световой блик.
		ctx.save();
		ctx.translate(-60, 0);
		const sheen = ctx.createLinearGradient(180, 0, 720, 0);
		sheen.addColorStop(0, 'rgba(255, 255, 255, 0.3)');
		sheen.addColorStop(0.5, 'rgba(255, 255, 255, 0.06)');
		sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
		ctx.fillStyle = sheen;
		ctx.beginPath();
		ctx.moveTo(100, -120);
		ctx.lineTo(270, -120);
		ctx.lineTo(660, 620);
		ctx.lineTo(490, 620);
		ctx.closePath();
		ctx.fill();
		ctx.restore();

		// Прозрачные пузыри.
		drawCardBubble(ctx, 886, 408, 176, accent);
		drawCardBubble(ctx, 956, 82, 54, accent);

		// Мягкое свечение и иконка модуля.
		const iconGlow = ctx.createRadialGradient(176, 270, 0, 176, 270, 220);
		iconGlow.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
		iconGlow.addColorStop(0.55, cardRgba(accent, 0.08));
		iconGlow.addColorStop(1, cardRgba(accent, 0));
		ctx.fillStyle = iconGlow;
		ctx.fillRect(0, 0, width, height);

		if (iconImage) {
			ctx.save();
			ctx.globalCompositeOperation = 'multiply';
			ctx.imageSmoothingQuality = 'high';
			ctx.drawImage(iconImage, 58, 152, 236, 236);
			ctx.restore();
		}

		ctx.restore();

		// Светящаяся стеклянная кромка.
		traceRoundedRect(ctx, margin, margin, width - margin * 2, height - margin * 2, radius);
		const border = ctx.createLinearGradient(0, 0, width, height);
		border.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
		border.addColorStop(0.42, 'rgba(255, 255, 255, 0.82)');
		border.addColorStop(1, cardRgba(accent, 0.72));
		ctx.strokeStyle = border;
		ctx.lineWidth = 3;
		ctx.stroke();

		traceRoundedRect(ctx, margin + 6, margin + 6, width - (margin + 6) * 2, height - (margin + 6) * 2, radius - 6);
		ctx.strokeStyle = 'rgba(255, 255, 255, 0.42)';
		ctx.lineWidth = 1.4;
		ctx.stroke();

		ctx.textAlign = 'left';
		ctx.textBaseline = 'middle';
		ctx.font = '600 23px ' + CARD_FONT_STACK;
		ctx.fillStyle = accent;
		ctx.fillText('МОДУЛЬ ' + String(index + 1).padStart(2, '0'), 304, 80);

		drawCardSnowflake(ctx, 936, 80, 20, cardRgba(accent, 0.88), 2.2);

		const divider = ctx.createLinearGradient(304, 0, 952, 0);
		divider.addColorStop(0, cardRgba(accent, 0.46));
		divider.addColorStop(0.45, 'rgba(255, 255, 255, 0.55)');
		divider.addColorStop(1, 'rgba(255, 255, 255, 0)');
		ctx.fillStyle = divider;
		ctx.fillRect(304, 121, 648, 1.5);

		let fontSize = 82;
		let lines = [];
		while (fontSize >= 48) {
			ctx.font = '700 ' + fontSize + 'px ' + CARD_FONT_STACK;
			lines = wrapCardTitle(ctx, title, 632);
			if (lines.length <= 2) break;
			fontSize -= 4;
		}

		const lineHeight = fontSize * 1.18;
		const blockHeight = lines.length * lineHeight;
		const titleCenterY = 274;
		const firstLineY = titleCenterY - blockHeight / 2 + lineHeight / 2;

		ctx.fillStyle = '#082744';
		for (let i = 0; i < lines.length; i++) {
			ctx.fillText(lines[i], 304, firstLineY + i * lineHeight);
		}

		const bar = ctx.createLinearGradient(304, 0, 466, 0);
		bar.addColorStop(0, cardRgba(accent, 0.92));
		bar.addColorStop(1, cardRgba(accent, 0.08));
		ctx.fillStyle = bar;
		traceRoundedRect(ctx, 304, 447, 162, 4, 2);
		ctx.fill();

		ctx.textAlign = 'right';
		ctx.font = '600 19px ' + CARD_FONT_STACK;
		ctx.fillStyle = 'rgba(8, 39, 68, 0.42)';
		ctx.fillText(String(index + 1).padStart(2, '0') + ' / ' + String(CFG.cardTitles.length).padStart(2, '0'), 950, 449);

		const texture = new THREE.CanvasTexture(canvas);
		texture.encoding = THREE.sRGBEncoding;
		texture.minFilter = THREE.LinearMipmapLinearFilter;
		texture.magFilter = THREE.LinearFilter;
		texture.generateMipmaps = true;
		return texture;
	}

	// Оборотная сторона карточек модулей: то же стекло, но с золотым
	// поздравлением. Она появляется, когда карточка переворачивается.
	function makeCardBackTexture() {
		const width = 1024;
		const height = 512;
		const margin = 14;
		const radius = 64;
		const canvas = document.createElement('canvas');
		canvas.width = width;
		canvas.height = height;
		const ctx = canvas.getContext('2d');

		ctx.clearRect(0, 0, width, height);

		// Тёмное зимнее стекло.
		traceRoundedRect(ctx, margin, margin, width - margin * 2, height - margin * 2, radius);
		const background = ctx.createLinearGradient(0, 0, width, height);
		background.addColorStop(0, '#06162d');
		background.addColorStop(0.48, '#0c2948');
		background.addColorStop(1, '#163d62');
		ctx.fillStyle = background;
		ctx.fill();

		ctx.save();
		ctx.clip();

		// Тёплое сияние за поздравлением и холодный блик сверху.
		const centerGlow = ctx.createRadialGradient(width / 2, height * 0.5, 0, width / 2, height * 0.5, 430);
		centerGlow.addColorStop(0, 'rgba(255, 218, 132, 0.23)');
		centerGlow.addColorStop(0.52, 'rgba(82, 154, 244, 0.12)');
		centerGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
		ctx.fillStyle = centerGlow;
		ctx.fillRect(0, 0, width, height);

		const topLight = ctx.createLinearGradient(0, 0, 0, 300);
		topLight.addColorStop(0, 'rgba(255, 255, 255, 0.16)');
		topLight.addColorStop(1, 'rgba(255, 255, 255, 0)');
		ctx.fillStyle = topLight;
		ctx.fillRect(0, 0, width, 300);

		// Снежинки по углам.
		drawCardSnowflake(ctx, 116, 126, 58, 'rgba(184, 225, 255, 0.3)', 2.4);
		drawCardSnowflake(ctx, 908, 392, 62, 'rgba(184, 225, 255, 0.26)', 2.2);
		drawCardSnowflake(ctx, 920, 108, 34, 'rgba(246, 216, 154, 0.28)', 1.8);
		drawCardSnowflake(ctx, 104, 400, 38, 'rgba(246, 216, 154, 0.24)', 1.8);

		// Россыпь мелких звёзд.
		for (let i = 0; i < 54; i++) {
			const x = (i * 197.3 + 83) % (width - 80) + 40;
			const y = (i * 131.7 + 47) % (height - 80) + 40;
			const starRadius = i % 7 === 0 ? 2.2 : i % 3 === 0 ? 1.5 : 1;
			ctx.fillStyle = i % 4 === 0 ? 'rgba(255, 224, 160, 0.48)' : 'rgba(225, 243, 255, 0.42)';
			ctx.beginPath();
			ctx.arc(x, y, starRadius, 0, TAU);
			ctx.fill();
		}

		// Тонкие золотые дуги-гирлянды.
		ctx.strokeStyle = 'rgba(246, 206, 120, 0.2)';
		ctx.lineWidth = 2;
		ctx.beginPath();
		ctx.arc(width / 2, 560, 410, Math.PI * 1.12, Math.PI * 1.88);
		ctx.stroke();
		ctx.beginPath();
		ctx.arc(width / 2, 560, 438, Math.PI * 1.2, Math.PI * 1.8);
		ctx.stroke();

		ctx.restore();

		// Светящаяся кромка и золотая рамка.
		traceRoundedRect(ctx, margin, margin, width - margin * 2, height - margin * 2, radius);
		ctx.strokeStyle = 'rgba(190, 227, 255, 0.78)';
		ctx.lineWidth = 3;
		ctx.stroke();
		traceRoundedRect(ctx, margin + 10, margin + 10, width - (margin + 10) * 2, height - (margin + 10) * 2, radius - 8);
		ctx.strokeStyle = 'rgba(246, 206, 120, 0.58)';
		ctx.lineWidth = 2;
		ctx.stroke();

		ctx.textAlign = 'center';
		ctx.textBaseline = 'middle';
		ctx.save();
		ctx.shadowColor = 'rgba(255, 211, 128, 0.4)';
		ctx.shadowBlur = 18;

		ctx.fillStyle = 'rgba(247, 228, 182, 0.9)';
		ctx.font = '600 25px ' + CARD_FONT_STACK;
		ctx.fillText('· КОНСИСТ-ОС ·', width / 2, 80);

		ctx.fillStyle = '#f7e4b6';
		ctx.font = '600 64px Georgia, "Times New Roman", serif';
		ctx.fillText('С Новым', width / 2, 148);

		const gold = ctx.createLinearGradient(0, 190, 0, 334);
		gold.addColorStop(0, '#fff7dc');
		gold.addColorStop(0.48, '#f4cf80');
		gold.addColorStop(1, '#c68d32');
		ctx.fillStyle = gold;
		ctx.font = '700 166px Georgia, "Times New Roman", serif';
		ctx.fillText('2027', width / 2, 272);

		ctx.fillStyle = '#f7e4b6';
		ctx.font = '600 68px Georgia, "Times New Roman", serif';
		ctx.fillText('годом!', width / 2, 392);
		ctx.restore();

		// Декоративный разделитель с пятиконечной звездой.
		ctx.strokeStyle = 'rgba(246, 206, 120, 0.62)';
		ctx.lineWidth = 2;
		ctx.beginPath();
		ctx.moveTo(width / 2 - 150, 448);
		ctx.lineTo(width / 2 - 28, 448);
		ctx.moveTo(width / 2 + 28, 448);
		ctx.lineTo(width / 2 + 150, 448);
		ctx.stroke();

		ctx.save();
		ctx.translate(width / 2, 448);
		ctx.fillStyle = '#f6d790';
		ctx.beginPath();
		for (let i = 0; i < 10; i++) {
			const starRadius = i % 2 === 0 ? 13 : 5.5;
			const angle = -Math.PI / 2 + (i * Math.PI) / 5;
			const x = Math.cos(angle) * starRadius;
			const y = Math.sin(angle) * starRadius;
			if (i === 0) ctx.moveTo(x, y);
			else ctx.lineTo(x, y);
		}
		ctx.closePath();
		ctx.fill();
		ctx.restore();

		const texture = new THREE.CanvasTexture(canvas);
		texture.encoding = THREE.sRGBEncoding;
		texture.minFilter = THREE.LinearMipmapLinearFilter;
		texture.magFilter = THREE.LinearFilter;
		texture.generateMipmaps = true;
		return texture;
	}

	function createCardShape(width, height, radius) {
		const shape = new THREE.Shape();
		const x = -width / 2;
		const y = -height / 2;

		shape.moveTo(x + radius, y);
		shape.lineTo(x + width - radius, y);
		shape.quadraticCurveTo(x + width, y, x + width, y + radius);
		shape.lineTo(x + width, y + height - radius);
		shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
		shape.lineTo(x + radius, y + height);
		shape.quadraticCurveTo(x, y + height, x, y + height - radius);
		shape.lineTo(x, y + radius);
		shape.quadraticCurveTo(x, y, x + radius, y);
		shape.closePath();
		return shape;
	}

	function createCardGeometry(width, height, depth, radius) {
		const shape = createCardShape(width, height, radius);
		const geometry = new THREE.ExtrudeGeometry(shape, {
			depth: depth,
			bevelEnabled: false,
			curveSegments: 10,
		});
		geometry.translate(0, 0, -depth / 2);
		geometry.computeBoundingSphere();
		return geometry;
	}

	function createCardFaceGeometry(width, height, radius) {
		const shape = createCardShape(width, height, radius);
		const geometry = new THREE.ShapeGeometry(shape, 10);
		const position = geometry.attributes.position;
		const uv = geometry.attributes.uv;

		if (uv) {
			for (let i = 0; i < position.count; i++) {
				uv.setXY(i, (position.getX(i) + width / 2) / width, (position.getY(i) + height / 2) / height);
			}
			uv.needsUpdate = true;
		}

		geometry.computeBoundingSphere();
		return geometry;
	}

	function mergeTextGeometries(geometries) {
		const positions = [];
		const normals = [];
		const uvs = [];
		const groups = [];
		let vertexOffset = 0;

		for (let i = 0; i < geometries.length; i++) {
			const source = geometries[i].index ? geometries[i].toNonIndexed() : geometries[i];
			const position = source.attributes.position;
			const normal = source.attributes.normal;
			const uv = source.attributes.uv;

			for (let k = 0; k < position.count; k++) {
				positions.push(position.getX(k), position.getY(k), position.getZ(k));
				if (normal) normals.push(normal.getX(k), normal.getY(k), normal.getZ(k));
				if (uv) uvs.push(uv.getX(k), uv.getY(k));
			}

			const sourceGroups =
				source.groups && source.groups.length ? source.groups : [{ start: 0, count: position.count, materialIndex: 0 }];
			for (let g = 0; g < sourceGroups.length; g++) {
				groups.push({
					start: sourceGroups[g].start + vertexOffset,
					count: sourceGroups[g].count,
					materialIndex: sourceGroups[g].materialIndex,
				});
			}

			vertexOffset += position.count;
		}

		const merged = new THREE.BufferGeometry();
		merged.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
		if (normals.length) {
			merged.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
		}
		if (uvs.length) {
			merged.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
		}
		for (let g = 0; g < groups.length; g++) {
			merged.addGroup(groups[g].start, groups[g].count, groups[g].materialIndex);
		}
		merged.computeBoundingBox();
		merged.computeBoundingSphere();
		return merged;
	}

	function loadCardIcons(callback) {
		const sources = Array.isArray(window.CARD_ICONS) ? window.CARD_ICONS : [];
		const count = CFG.cardTitles.length;
		const icons = new Array(count).fill(null);
		let remaining = count;
		let finished = false;

		function settle(index, image) {
			if (finished) return;
			if (index >= 0) icons[index] = image;
			remaining--;
			if (remaining <= 0) {
				finished = true;
				callback(icons);
			}
		}

		if (count === 0) {
			callback(icons);
			return;
		}

		for (let i = 0; i < count; i++) {
			const source = sources[i];
			if (!source) {
				settle(-1, null);
				continue;
			}

			const image = new Image();
			image.onload = function () {
				settle(i, image);
			};
			image.onerror = function () {
				settle(i, null);
			};
			image.src = source;
		}
	}

	function decodeBase64Buffer(base64) {
		const binary = atob(base64);
		const bytes = new Uint8Array(binary.length);
		for (let i = 0; i < binary.length; i++) {
			bytes[i] = binary.charCodeAt(i);
		}
		return bytes.buffer;
	}

	function loadChristmasModels(callback) {
		const data = {
			sleigh: window.REALISTIC_SLEIGH_MODEL,
			santa: window.REALISTIC_SANTA_MODEL,
			reindeer: window.REINDEER_ANIMATED_MODEL,
			tree: window.DECORATED_TREE_MODEL,
			movieCamera: window.MOVIE_CAMERA_MODEL,
			cat: window.GREY_TABBY_CAT_MODEL,
		};
		const names = ['sleigh', 'santa', 'reindeer', 'tree', 'movieCamera', 'cat'];
		const optional = { tree: true, movieCamera: true, cat: true };
		const models = {};
		let remaining = names.length;
		let failed = false;
		let finished = false;

		function settle(name, model) {
			if (finished) return;
			if (model) {
				models[name] = model;
			} else if (!optional[name]) {
				failed = true;
			}
			remaining--;
			if (remaining <= 0) {
				finished = true;
				callback(failed ? null : models);
			}
		}

		if (!THREE.GLTFLoader) {
			callback(null);
			return;
		}

		const loader = new THREE.GLTFLoader();
		for (let i = 0; i < names.length; i++) {
			const name = names[i];
			const base64 = data[name];
			if (!base64) {
				settle(name, null);
				continue;
			}

			let buffer;
			try {
				buffer = decodeBase64Buffer(base64);
			} catch (error) {
				settle(name, null);
				continue;
			}

			loader.parse(
				buffer,
				'',
				function (gltf) {
					if (name === 'reindeer' && gltf.animations && gltf.animations.length > 0) {
						models.reindeerAnimations = gltf.animations;
					}
					const preparedScene = name === 'tree' ? prepareDecoratedTree(gltf.scene, models) : gltf.scene;
					settle(name, preparedScene);
				},
				function (error) {
					console.warn('Модель сцены не загрузилась: ' + name, error);
					settle(name, null);
				}
			);
		}
	}

	// Фотореалистичная Луна — отдельный PNG с прозрачным фоном. Ждём загрузку,
	// чтобы уже первая отрисовка неба получила настоящий лунный диск, а при
	// ошибке остаётся процедурный запасной вариант.
	function loadMoonTexture(callback) {
		const source = window.MOON_TEXTURE_DATA;
		if (!source) {
			callback(null);
			return;
		}
		const image = new Image();
		let finished = false;
		function settle(result) {
			if (finished) return;
			finished = true;
			callback(result);
		}
		image.onload = function () {
			if (typeof image.decode === 'function') {
				image.decode().then(
					function () {
						settle(image);
					},
					function () {
						settle(image);
					}
				);
			} else {
				settle(image);
			}
		};
		image.onerror = function () {
			settle(null);
		};
		image.src = source;
	}

	// Подготавливает нарядную ёлку: запоминает позиции её 40 ламп, убирает
	// сами лампы-меши (их заменит общая система точек) и ставит низ ёлки на y=0.
	function prepareDecoratedTree(root, models) {
		// Оборачиваем модель в отдельную группу, чтобы масштаб и позицию каждой
		// ёлочки можно было менять, не затирая выравнивание по нижней точке.
		const template = new THREE.Group();
		template.name = 'Нарядная ёлка — шаблон';
		template.add(root);
		template.updateMatrixWorld(true);

		const lightPositions = [];
		const lightNodes = [];
		template.traverse(function (node) {
			if (/^Light_\d+$/i.test(node.name)) {
				lightPositions.push(node.getWorldPosition(new THREE.Vector3()));
				lightNodes.push(node);
			}
		});
		for (let i = 0; i < lightNodes.length; i++) {
			if (lightNodes[i].parent) {
				lightNodes[i].parent.remove(lightNodes[i]);
			}
		}

		template.updateMatrixWorld(true);
		const bounds = new THREE.Box3().setFromObject(template);
		const minY = Number.isFinite(bounds.min.y) ? bounds.min.y : 0;
		root.position.y -= minY;
		template.updateMatrixWorld(true);
		for (let i = 0; i < lightPositions.length; i++) {
			lightPositions[i].y -= minY;
		}

		let starMaterial = null;
		template.traverse(function (node) {
			if (!node.isMesh || !node.material) return;
			const materials = Array.isArray(node.material) ? node.material : [node.material];
			for (let i = 0; i < materials.length; i++) {
				if (materials[i] && materials[i].name === 'Star_Gold') {
					starMaterial = materials[i];
				}
			}
		});

		models.treeLights = lightPositions;
		models.treeStarMaterial = starMaterial;
		models.treeHeight = bounds.max.y - minY;
		models.treeRadius = Math.max(bounds.max.x - bounds.min.x, bounds.max.z - bounds.min.z) / 2;
		return template;
	}

	// Рисует на шерсти оленей светлые пятна, как на референсе. Материал
	// Fur_Reindeer использует серую текстуру, умноженную на коричневый цвет,
	// поэтому сначала запекаем цвет в текстуру, затем добавляем пятна.
	function applyReindeerSpots(root) {
		function srgbToLinear(value) {
			return value <= 0.04045 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
		}

		function linearToSrgb(value) {
			const clamped = Math.max(0, Math.min(1, value));
			return clamped <= 0.0031308 ? clamped * 12.92 : 1.055 * Math.pow(clamped, 1 / 2.4) - 0.055;
		}

		function seededRandom(seed) {
			let value = seed | 0;
			return function () {
				value = (value + 0x6d2b79f5) | 0;
				let t = Math.imul(value ^ (value >>> 15), 1 | value);
				t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
				return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
			};
		}

		const processed = [];

		root.traverse(function (child) {
			if (!child.isMesh || !child.material) return;
			const material = child.material;
			if (
				!material.isMeshStandardMaterial ||
				!/^Fur_Reindeer$/i.test(material.name) ||
				!material.map ||
				!material.map.image ||
				processed.indexOf(material) !== -1
			) {
				return;
			}
			processed.push(material);

			const size = 512;
			const canvas = document.createElement('canvas');
			canvas.width = size;
			canvas.height = size;
			const context = canvas.getContext('2d');
			context.drawImage(material.map.image, 0, 0, size, size);

			const image = context.getImageData(0, 0, size, size);
			const pixels = image.data;
			const tint = material.color;
			for (let i = 0; i < pixels.length; i += 4) {
				pixels[i] = Math.round(linearToSrgb(srgbToLinear(pixels[i] / 255) * tint.r) * 255);
				pixels[i + 1] = Math.round(linearToSrgb(srgbToLinear(pixels[i + 1] / 255) * tint.g) * 255);
				pixels[i + 2] = Math.round(linearToSrgb(srgbToLinear(pixels[i + 2] / 255) * tint.b) * 255);
			}
			context.putImageData(image, 0, 0);

			const random = seededRandom(2027);
			for (let i = 0; i < 45; i++) {
				const x = random() * size;
				const y = random() * size;
				const radius = 5 + random() * 6;
				const gradient = context.createRadialGradient(x, y, radius * 0.2, x, y, radius);
				gradient.addColorStop(0, 'rgba(238, 225, 201, 0.95)');
				gradient.addColorStop(0.72, 'rgba(232, 215, 188, 0.9)');
				gradient.addColorStop(1, 'rgba(230, 210, 180, 0)');
				context.fillStyle = gradient;
				context.beginPath();
				context.arc(x, y, radius, 0, Math.PI * 2);
				context.fill();
			}

			const spotted = new THREE.CanvasTexture(canvas);
			spotted.flipY = material.map.flipY;
			spotted.wrapS = material.map.wrapS;
			spotted.wrapT = material.map.wrapT;
			spotted.minFilter = material.map.minFilter;
			spotted.magFilter = material.map.magFilter;
			spotted.anisotropy = material.map.anisotropy;
			spotted.encoding = THREE.sRGBEncoding;
			spotted.needsUpdate = true;

			material.map = spotted;
			material.color.setRGB(1, 1, 1);
			material.needsUpdate = true;
		});
	}

	// Переводит скелет реалистичного Деда Мороза в позу сидящего кучера.
	// Модель в исходнике стоит в A-позе; поворачиваем бёдра, колени и руки
	// вокруг мировых осей до добавления в группу саней.
	function poseSantaForSleigh(model) {
		const X = new THREE.Vector3(1, 0, 0);
		const Z = new THREE.Vector3(0, 0, 1);

		function rotateBone(name, axis, angle) {
			const bone = model.getObjectByName(name);
			if (!bone) return;
			bone.updateWorldMatrix(true, false);
			const oldWorld = new THREE.Quaternion();
			bone.getWorldQuaternion(oldWorld);
			const parentWorld = new THREE.Quaternion();
			bone.parent.getWorldQuaternion(parentWorld);
			const desiredWorld = new THREE.Quaternion().setFromAxisAngle(axis, angle).multiply(oldWorld);
			bone.quaternion.copy(parentWorld.clone().invert().multiply(desiredWorld));
			bone.updateMatrixWorld(true);
		}

		model.updateMatrixWorld(true);
		rotateBone('LeftUpLeg', X, -1.35);
		rotateBone('RightUpLeg', X, -1.35);
		rotateBone('LeftLeg', X, 2.4);
		rotateBone('RightLeg', X, 2.4);
		rotateBone('LeftArm', X, -0.55);
		rotateBone('RightArm', X, -0.55);
		rotateBone('LeftForeArm', X, -0.6);
		rotateBone('RightForeArm', X, -0.6);
		rotateBone('LeftArm', Z, -0.35);
		rotateBone('RightArm', Z, 0.35);
		rotateBone('LeftForeArm', Z, -0.15);
		rotateBone('RightForeArm', Z, 0.15);
		model.updateMatrixWorld(true);
	}

	/* ------------------------------------------------------------------ */
	/* Инициализация сцены                                                 */
	/* ------------------------------------------------------------------ */

	function init(cardIcons, sleighModels, moonImage) {
		// --- Рендерер -----------------------------------------------------
		const renderer = new THREE.WebGLRenderer({
			canvas: canvas,
			antialias: true,
			alpha: false,
			powerPreference: 'high-performance',
		});
		renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
		renderer.outputEncoding = THREE.sRGBEncoding;
		renderer.toneMapping = THREE.ACESFilmicToneMapping;
		renderer.toneMappingExposure = 1.0;
		renderer.shadowMap.enabled = true;
		renderer.shadowMap.type = THREE.PCFSoftShadowMap;

		// --- Сцена и камера ----------------------------------------------
		const scene = new THREE.Scene();
		scene.fog = new THREE.FogExp2(0x081426, 0.017);

		const camera = new THREE.PerspectiveCamera(CFG.fov, 1, 0.1, 160);
		const target = new THREE.Vector3(0, CFG.targetY, 0);

		let simulationTime = 0;

		// Вступление идёт по реальному времени: карточки модулей вылетают
		// сразу, затем вступление ждёт нажатия «НАЧИНАЕМ». Вся остальная
		// анимация стартует только при проявлении видеокарточек; до этого
		// simulationTime остаётся нулём.
		const intro = {
			elapsed: -CFG.intro.loaderDelaySeconds,
			// Кнопка «НАЧИНАЕМ» нажата: можно запускать клип и проявлять сцену.
			started: false,
			revealStart: Infinity,
			revealSeconds: CFG.intro.videoRevealSeconds,
			clipFadeSeconds: CFG.intro.videoRevealSeconds,
			revealed: false,
			clipStarted: false,
			finished: false,
		};
		// Общие множители вступления для света, прожекторов и светящихся
		// элементов сцены. Сцена уже полностью освещена до нажатия
		// «НАЧИНАЕМ», поэтому старт клипа не должен её затемнять и мигать.
		const introFx = {
			light: 1,
			spotlights: 1,
			glow: 1,
			disco: 1,
		};

		// Стартовая кнопка активируется только после того, как готовы все
		// медиаресурсы сцены: клип (SnowClip.isReady), звуки салюта, подарка
		// и снежка, текстура логотипа, фото и логотип таблички, а также
		// видео-пасхалка с Дедом Морозом. Звуки декодируются в
		// OfflineAudioContext заранее; список пополняется по мере инициализации,
		// а готовность проверяется в animate().
		const mediaLoadPromises = [];
		let mediaAssetsLoaded = false;

		function trackMediaLoad(promise) {
			mediaLoadPromises.push(
				Promise.resolve(promise).catch(function (error) {
					console.warn('Медиаресурс сцены не загрузился:', error);
					return null;
				})
			);
		}

		// Фото и логотип таблички — тоже медиа: кнопка запуска не должна
		// появиться, пока они не загружены и не готовы к отрисовке.
		function trackImageSource(image, source) {
			if (!image || !source) return;
			const ready = new Promise(function (resolve) {
				let settled = false;
				function finish() {
					if (settled) return;
					settled = true;
					if (typeof image.decode === 'function') {
						image.decode().then(resolve, resolve);
					} else {
						resolve();
					}
				}
				if (image.complete && image.naturalWidth > 0) {
					finish();
					return;
				}
				image.addEventListener('load', finish, { once: true });
				image.addEventListener(
					'error',
					function () {
						settled = true;
						resolve();
					},
					{ once: true }
				);
			});
			image.src = source;
			trackMediaLoad(ready);
		}

		trackImageSource(lightingPlaqueBg, window.LIGHTING_PLAQUE_BG_DATA);
		trackImageSource(lightingPlaqueLogo, window.LIGHTING_PLAQUE_LOGO_DATA);

		// Видео лежит в закрытом dialog. Явно просим его загрузиться и ждём
		// canplaythrough, чтобы окно с танцем открылось сразу по клику.
		function trackVideoSource(video) {
			if (!video) return;
			const ready = new Promise(function (resolve) {
				let settled = false;
				function finish() {
					if (settled) return;
					settled = true;
					resolve();
				}
				if (video.readyState >= 4) {
					finish();
					return;
				}
				video.addEventListener('canplaythrough', finish, { once: true });
				video.addEventListener('error', finish, { once: true });
				try {
					// Если браузер уже начал загрузку по preload="auto", не
					// сбрасываем её. Иначе явно стартуем видео из закрытого dialog.
					if (video.networkState !== 2) video.load();
				} catch (error) {
					finish();
				}
			});
			trackMediaLoad(ready);
		}

		trackVideoSource(santaDanceVideo);
		trackVideoSource(catVideo);

		let skyTexture = null;
		let skyAspect = 0;

		function refreshSky(aspect) {
			if (skyTexture) skyTexture.dispose();
			skyTexture = makeSkyTexture(aspect, moonImage);
			scene.background = skyTexture;
			skyAspect = aspect;
		}

		function applyEnvironment() {
			const envTexture = makeEnvironmentTexture();
			const pmrem = new THREE.PMREMGenerator(renderer);
			const envTarget = pmrem.fromEquirectangular(envTexture);
			scene.environment = envTarget.texture;
			envTexture.dispose();
			pmrem.dispose();
		}

		try {
			applyEnvironment();
		} catch (error) {
			// Без карты окружения сцена всё равно останется работоспособной.
			console.warn('Не удалось построить карту окружения:', error);
		}

		// --- Свет --------------------------------------------------------
		const hemisphere = new THREE.HemisphereLight(0x98c1ff, 0x040a13, 0.42);
		scene.add(hemisphere);

		// Луна в правом верхнем углу — это ключевой источник света.
		// Направление задаётся в системе координат камеры (вправо, вверх,
		// чуть в сторону зрителя), поэтому тень всегда падает от луны.
		const moonLightCameraDirection = new THREE.Vector3(
			CFG.moonScreenX * 2 - 1,
			1 - CFG.moonScreenY * 2,
			0.9
		).normalize();
		const moonLightWorldDirection = new THREE.Vector3();

		const keyLight = new THREE.DirectionalLight(0xf4f9ff, 2.2);
		keyLight.castShadow = true;
		const smallScreen = Math.min(window.innerWidth, window.innerHeight) < 700 || window.innerWidth < 760;
		const shadowMapSize = Math.min(smallScreen ? 1024 : 2048, renderer.capabilities.maxTextureSize || 2048);
		keyLight.shadow.mapSize.set(shadowMapSize, shadowMapSize);
		keyLight.shadow.camera.left = -10;
		keyLight.shadow.camera.right = 10;
		keyLight.shadow.camera.top = 10;
		keyLight.shadow.camera.bottom = -10;
		keyLight.shadow.camera.near = 1;
		keyLight.shadow.camera.far = 42;
		keyLight.shadow.bias = -0.0005;
		keyLight.shadow.normalBias = 0.045;
		keyLight.shadow.camera.updateProjectionMatrix();
		keyLight.target.position.copy(target);
		scene.add(keyLight.target);
		scene.add(keyLight);

		const fillLight = new THREE.DirectionalLight(0x6596ff, 0.36);
		fillLight.position.set(7, 6, -8);
		scene.add(fillLight);

		const backGlow = new THREE.PointLight(0x76b8ff, 0.85, 24, 2);
		backGlow.position.set(0, 2.6, -4.2);
		scene.add(backGlow);

		const baseLightIntensities = {
			hemisphere: hemisphere.intensity,
			key: keyLight.intensity,
			fill: fillLight.intensity,
			backGlow: backGlow.intensity,
		};
		let lightingGain = 0.4;

		function applyLightingGain() {
			const gain = lightingGain * introFx.light;
			hemisphere.intensity = baseLightIntensities.hemisphere * gain;
			keyLight.intensity = baseLightIntensities.key * gain;
			fillLight.intensity = baseLightIntensities.fill * gain;
			backGlow.intensity = baseLightIntensities.backGlow * gain;
		}

		// --- Текстуры и материалы ----------------------------------------
		const islandSideMaterial = new THREE.MeshStandardMaterial({
			color: 0x0a192d,
			roughness: 0.25,
			metalness: 0.45,
			envMapIntensity: 0.9,
		});

		// --- Трёхстрочная надпись -----------------------------------------
		const font = new THREE.FontLoader().parse(window.HELVETIKER_BOLD_FONT);
		const subtitleFont = new THREE.FontLoader().parse(window.PTSANS_BOLD_FONT);

		function createTextLine(text, typeface, size, height, targetWidth, curveSegments, bevel) {
			const geometry = new THREE.TextGeometry(text, {
				font: typeface,
				size: size,
				height: height,
				curveSegments: curveSegments,
				bevelEnabled: true,
				bevelThickness: bevel.thickness,
				bevelSize: bevel.size,
				bevelSegments: bevel.segments,
			});

			geometry.computeBoundingBox();
			let lineBox = geometry.boundingBox;
			const uniformScale = targetWidth / (lineBox.max.x - lineBox.min.x);
			geometry.scale(uniformScale, uniformScale, uniformScale);
			geometry.computeBoundingBox();
			lineBox = geometry.boundingBox;
			geometry.translate(-(lineBox.min.x + lineBox.max.x) / 2, -lineBox.min.y, -(lineBox.min.z + lineBox.max.z) / 2);
			geometry.computeBoundingBox();
			lineBox = geometry.boundingBox;

			return {
				geometry: geometry,
				height: lineBox.max.y - lineBox.min.y,
			};
		}

		const titleLine = createTextLine(CFG.text, font, 2.15, 0.7, CFG.textWidth, 8, {
			thickness: 0.08,
			size: 0.06,
			segments: 4,
		});
		const subtitleLine = createTextLine(CFG.subtitle, subtitleFont, 0.95, 0.58, CFG.subtitleWidth, 6, {
			thickness: 0.045,
			size: 0.034,
			segments: 3,
		});
		const middleLine = createTextLine(CFG.middle, subtitleFont, 0.95, 0.58, CFG.middleWidth, 6, {
			thickness: 0.045,
			size: 0.034,
			segments: 3,
		});

		function fitTextLineHeight(line, targetHeight) {
			const scale = targetHeight / line.height;
			line.geometry.scale(1, scale, 1);
			line.geometry.computeBoundingBox();
			line.height = line.geometry.boundingBox.max.y - line.geometry.boundingBox.min.y;
		}

		fitTextLineHeight(middleLine, titleLine.height * CFG.middleHeightRatio);
		fitTextLineHeight(subtitleLine, titleLine.height * CFG.subtitleHeightRatio);

		const stackBaseY = CFG.podiumHeight + CFG.textBaseY;
		subtitleLine.geometry.translate(0, stackBaseY, 0);
		middleLine.geometry.translate(0, stackBaseY + subtitleLine.height + CFG.textGap, 0);
		titleLine.geometry.translate(
			0,
			stackBaseY + subtitleLine.height + CFG.textGap + middleLine.height + CFG.textGap,
			0
		);

		const textGeometry = mergeTextGeometries([titleLine.geometry, middleLine.geometry, subtitleLine.geometry]);
		const box = textGeometry.boundingBox;

		const letterHalfDepth = (box.max.z - box.min.z) / 2;

		const capMaterial = new THREE.MeshPhysicalMaterial({
			color: 0x1f3446,
			roughness: 0.3,
			metalness: 0.18,
			clearcoat: 0.78,
			clearcoatRoughness: 0.2,
			emissive: 0x03101a,
			emissiveIntensity: 0.14,
			envMapIntensity: 0.55,
		});

		const sideMaterial = new THREE.MeshPhysicalMaterial({
			color: 0x0c1a28,
			roughness: 0.27,
			metalness: 0.36,
			clearcoat: 0.62,
			clearcoatRoughness: 0.18,
			emissive: 0x020a12,
			emissiveIntensity: 0.12,
			envMapIntensity: 0.65,
		});

		const letterMesh = new THREE.Mesh(textGeometry, [capMaterial, sideMaterial]);
		letterMesh.castShadow = true;
		letterMesh.receiveShadow = true;
		scene.add(letterMesh);

		// --- Гирлянда вокруг ёлочки ---------------------------------------
		// 300 огней идут по спирали вокруг силуэта: внизу шире, кверху уже,
		// а выше букв спираль сужается до логотипа.
		const garlandTreeBottom = stackBaseY;
		const garlandTreeTop =
			stackBaseY + subtitleLine.height + CFG.textGap + middleLine.height + CFG.textGap + titleLine.height;
		const garlandBottomY = garlandTreeBottom + 0.12;
		const garlandApexY = garlandTreeTop + CFG.garlandApexHeight;
		const garlandTopY = garlandApexY;
		const garlandBottomRadius = CFG.subtitleWidth / 2 + CFG.garlandMargin;
		const garlandTopRadius = CFG.textWidth / 2 + CFG.garlandMargin;
		const garlandLightCount = CFG.garlandLights;
		const garlandPositions = new Float32Array(garlandLightCount * 3);
		const garlandColors = new Float32Array(garlandLightCount * 3);
		const garlandPhases = new Float32Array(garlandLightCount);

		for (let i = 0; i < garlandLightCount; i++) {
			const t = i / (garlandLightCount - 1);
			const y = lerp(garlandBottomY, garlandTopY, t);
			let radius;
			if (y <= garlandTreeTop) {
				const treeT = clamp((y - garlandTreeBottom) / (garlandTreeTop - garlandTreeBottom), 0, 1);
				radius = lerp(garlandBottomRadius, garlandTopRadius, treeT);
			} else {
				const apexT = clamp((y - garlandTreeTop) / (garlandApexY - garlandTreeTop), 0, 1);
				radius = lerp(garlandTopRadius, CFG.garlandApexRadius, apexT);
			}
			const angle = Math.PI / 2 + CFG.garlandTurns * TAU * t;
			const offset = i * 3;
			garlandPositions[offset] = Math.cos(angle) * radius;
			garlandPositions[offset + 1] = y;
			garlandPositions[offset + 2] = Math.sin(angle) * radius * CFG.garlandDepthScale;
			garlandPhases[i] = (i * 2.399963) % TAU;
		}

		const garlandGeometry = new THREE.BufferGeometry();
		const garlandPositionAttribute = new THREE.BufferAttribute(garlandPositions, 3);
		const garlandColorAttribute = new THREE.BufferAttribute(garlandColors, 3);
		garlandColorAttribute.setUsage(THREE.DynamicDrawUsage);
		garlandGeometry.setAttribute('position', garlandPositionAttribute);
		garlandGeometry.setAttribute('color', garlandColorAttribute);

		const garlandTexture = makeGlowTexture();
		garlandTexture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
		const garlandMaterial = new THREE.PointsMaterial({
			color: 0xffffff,
			size: CFG.garlandSize,
			map: garlandTexture,
			transparent: true,
			opacity: 1,
			alphaTest: 0.01,
			depthWrite: false,
			sizeAttenuation: true,
			vertexColors: true,
			blending: THREE.AdditiveBlending,
			toneMapped: false,
			fog: false,
		});
		const garlandPoints = new THREE.Points(garlandGeometry, garlandMaterial);
		garlandPoints.frustumCulled = false;
		garlandPoints.renderOrder = 3;

		const garlandWireMaterial = new THREE.LineBasicMaterial({
			color: 0xffffff,
			transparent: true,
			opacity: 0.26,
			depthWrite: false,
			vertexColors: true,
			blending: THREE.AdditiveBlending,
			toneMapped: false,
			fog: false,
		});
		const garlandWire = new THREE.Line(garlandGeometry, garlandWireMaterial);
		garlandWire.frustumCulled = false;
		garlandWire.renderOrder = 2;

		const garlandGroup = new THREE.Group();
		garlandGroup.name = 'Цветная гирлянда — 300 огней вокруг ёлочки';
		garlandGroup.add(garlandWire, garlandPoints);
		scene.add(garlandGroup);

		// Пружинный отклик главной гирлянды на ритм.
		const garlandSpring = {
			offset: 0,
			velocity: 0,
		};

		// --- Логотип MEDTECH_ROSATOM на верхушке ----------------------------
		let logoTexture = null;
		const logoReady = new Promise(function (resolve) {
			logoTexture = new THREE.TextureLoader().load(
				window.KONSIST_LOGO_DATA,
				function () {
					resolve();
				},
				undefined,
				function () {
					resolve();
				}
			);
		});
		trackMediaLoad(logoReady);
		logoTexture.encoding = THREE.sRGBEncoding;
		logoTexture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());

		const logoMaterial = new THREE.SpriteMaterial({
			map: logoTexture,
			transparent: true,
			depthWrite: false,
			depthTest: true,
			toneMapped: false,
			fog: false,
		});
		const logoGlowMaterial = new THREE.SpriteMaterial({
			map: makeGlowTexture(),
			color: 0x9fe8ff,
			transparent: true,
			opacity: 0.38,
			blending: THREE.AdditiveBlending,
			depthWrite: false,
			depthTest: true,
			toneMapped: false,
			fog: false,
		});

		const logoWidth = 2.75;
		const logoHeight = logoWidth * (146 / 366);
		// Нижний край таблички должен оказаться выше окончания гирлянды.
		const logoBaseY = garlandTreeTop + CFG.garlandApexHeight * (1 + CFG.garlandSpringMax) + logoHeight / 2 + 0.12;

		const logoGroup = new THREE.Group();
		logoGroup.name = 'Логотип MEDTECH_ROSATOM на верхушке ёлочки';
		logoGroup.position.set(0, logoBaseY, 0);
		scene.add(logoGroup);

		const logoGlow = new THREE.Sprite(logoGlowMaterial);
		logoGlow.scale.set(3.75, 2.29, 1);
		logoGlow.renderOrder = 4;
		logoGroup.add(logoGlow);

		const logo = new THREE.Sprite(logoMaterial);
		logo.scale.set(logoWidth, logoHeight, 1);
		logo.renderOrder = 5;
		logo.userData.easterEgg = 'tree';
		logoGroup.add(logo);

		// --- Нарядные ёлочки по краю пола -----------------------------------
		// Ёлочек ровно столько же, сколько карточек модулей (без видео).
		const miniTreeTemplate = sleighModels && sleighModels.tree;
		const miniTreeLightPositions = (sleighModels && sleighModels.treeLights) || [];
		const miniTreeStarMaterial = (sleighModels && sleighModels.treeStarMaterial) || null;
		const miniTreeCount = miniTreeTemplate ? CFG.treeCount : 0;
		const miniTreeInnerLights = miniTreeLightPositions.length;
		const miniTreeSpiralLights = miniTreeTemplate ? CFG.treeSpiralLights : 0;
		const miniTreeLightsPerTree = miniTreeInnerLights + miniTreeSpiralLights;
		const miniTreeTargetHeight = 1.32;
		const miniTreeScale = miniTreeTemplate
			? miniTreeTargetHeight / Math.max(0.1, Number(sleighModels.treeHeight) || 2.5)
			: 1;
		const miniTreeRawHeight = miniTreeTemplate ? Math.max(1, Number(sleighModels.treeHeight) || 2.44) : 2.44;
		const miniTreeSpiralStartY = miniTreeRawHeight * 0.18;
		const miniTreeSpiralEndY = miniTreeRawHeight * 0.865;
		const miniTreeFoliageHeight = miniTreeRawHeight * 0.9;
		const miniTreeSpiralBaseRadius = (Number(sleighModels && sleighModels.treeRadius) || 1.06) * 1.22;
		const miniTreeHeightBoostMin = 1.25;
		const miniTreeHeightBoostMax = 1.45;
		const miniTreeBaseY = 0.02;
		const miniTreeRingRadius = CFG.islandRadius - 0.85;

		// Снежная подложка у основания; сама ёлка — готовая нарядная модель
		// с игрушками, золотой лентой, звездой и огнями.
		const miniTreeSnowMaterial = new THREE.MeshStandardMaterial({
			color: 0xe9f6ff,
			roughness: 0.9,
			metalness: 0.0,
			envMapIntensity: 0.35,
		});
		const miniTreeSnowBaseGeometry = new THREE.ConeGeometry(0.62, 0.16, 16, 1, false);

		if (miniTreeTemplate) {
			miniTreeTemplate.traverse(function (child) {
				if (!child.isMesh) return;
				child.castShadow = true;
				child.receiveShadow = true;
				child.frustumCulled = false;
				if (!child.material) return;
				const materials = Array.isArray(child.material) ? child.material : [child.material];
				for (let i = 0; i < materials.length; i++) {
					if (materials[i] && materials[i].isMeshStandardMaterial) {
						materials[i].envMapIntensity = 0.55;
					}
				}
			});
		}

		const miniTreePositions = [];
		const miniTreeGroups = [];
		const treeStarTargets = [];
		const hiddenTreeHitMaterial = new THREE.MeshBasicMaterial({ visible: false });
		const treeStarHitGeometry = new THREE.SphereGeometry(0.54, 12, 8);
		for (let i = 0; i < miniTreeCount; i++) {
			const angle = 0.64 + ((i + 0.5) * TAU) / miniTreeCount;
			const x = Math.sin(angle) * miniTreeRingRadius;
			const z = Math.cos(angle) * miniTreeRingRadius;
			const heightBoost = randRange(miniTreeHeightBoostMin, miniTreeHeightBoostMax);
			const treeScale = miniTreeScale * heightBoost;
			miniTreePositions.push({ x: x, z: z, scale: treeScale, angle: angle });

			const treeGroup = miniTreeTemplate.clone(true);
			treeGroup.name = 'Нарядная ёлочка ' + (i + 1);
			treeGroup.position.set(x, miniTreeBaseY, z);
			treeGroup.scale.setScalar(treeScale);

			const snowBase = new THREE.Mesh(miniTreeSnowBaseGeometry, miniTreeSnowMaterial);
			snowBase.position.y = 0.08;
			snowBase.castShadow = true;
			snowBase.receiveShadow = true;
			treeGroup.add(snowBase);

			miniTreeGroups.push(treeGroup);
			scene.add(treeGroup);

			// Невидимая сфера вокруг звезды ёлочки — удобная цель для клика.
			const starMesh = treeGroup.getObjectByName('Star');
			if (starMesh) {
				treeGroup.updateMatrixWorld(true);
				const starBox = new THREE.Box3().setFromObject(starMesh);
				const starCenter = starBox.getCenter(new THREE.Vector3());
				const starLocal = treeGroup.worldToLocal(starCenter.clone());
				const starHit = new THREE.Mesh(treeStarHitGeometry, hiddenTreeHitMaterial);
				starHit.position.copy(starLocal);
				starHit.visible = false;
				starHit.userData.easterEgg = 'tree';
				treeGroup.add(starHit);
				treeStarTargets.push(starHit);
			}
		}

		// Гирлянды ёлочек: 40 ламп из модели плюс отдельная спираль вокруг
		// каждой ёлочки — та же цветовая волна и пульс, что у главной гирлянды.
		const miniTreeGarlandLightCount = miniTreeCount * miniTreeLightsPerTree;
		const miniTreeGarlandPositions = new Float32Array(miniTreeGarlandLightCount * 3);
		const miniTreeGarlandColors = new Float32Array(miniTreeGarlandLightCount * 3);

		for (let t = 0; t < miniTreeCount; t++) {
			const tree = miniTreePositions[t];
			for (let j = 0; j < miniTreeInnerLights; j++) {
				const local = miniTreeLightPositions[j];
				const offset = (t * miniTreeLightsPerTree + j) * 3;
				miniTreeGarlandPositions[offset] = tree.x + local.x * tree.scale;
				miniTreeGarlandPositions[offset + 1] = miniTreeBaseY + local.y * tree.scale;
				miniTreeGarlandPositions[offset + 2] = tree.z + local.z * tree.scale;
			}

			for (let j = 0; j < miniTreeSpiralLights; j++) {
				const u = j / Math.max(1, miniTreeSpiralLights - 1);
				const localY = lerp(miniTreeSpiralStartY, miniTreeSpiralEndY, u);
				const taper = clamp(localY / miniTreeFoliageHeight, 0, 1);
				const localRadius = miniTreeSpiralBaseRadius * (1 - taper) + 0.025;
				const angle = Math.PI / 2 + t * 1.17 + CFG.treeSpiralTurns * TAU * u;
				const offset = (t * miniTreeLightsPerTree + miniTreeInnerLights + j) * 3;
				miniTreeGarlandPositions[offset] = tree.x + Math.cos(angle) * localRadius * tree.scale;
				miniTreeGarlandPositions[offset + 1] = miniTreeBaseY + localY * tree.scale;
				miniTreeGarlandPositions[offset + 2] = tree.z + Math.sin(angle) * localRadius * tree.scale;
			}
		}

		const miniTreeGarlandRestY = new Float32Array(miniTreeGarlandLightCount);
		for (let i = 0; i < miniTreeGarlandLightCount; i++) {
			miniTreeGarlandRestY[i] = miniTreeGarlandPositions[i * 3 + 1];
		}

		const miniTreeGarlandGeometry = new THREE.BufferGeometry();
		const miniTreeGarlandPositionAttribute = new THREE.BufferAttribute(miniTreeGarlandPositions, 3);
		miniTreeGarlandPositionAttribute.setUsage(THREE.DynamicDrawUsage);
		const miniTreeGarlandColorAttribute = new THREE.BufferAttribute(miniTreeGarlandColors, 3);
		miniTreeGarlandColorAttribute.setUsage(THREE.DynamicDrawUsage);
		miniTreeGarlandGeometry.setAttribute('position', miniTreeGarlandPositionAttribute);
		miniTreeGarlandGeometry.setAttribute('color', miniTreeGarlandColorAttribute);

		const miniTreeGarlandMaterial = new THREE.PointsMaterial({
			color: 0xffffff,
			size: CFG.treeGarlandSize,
			map: garlandTexture,
			transparent: true,
			opacity: 1,
			alphaTest: 0.01,
			depthWrite: false,
			sizeAttenuation: true,
			vertexColors: true,
			blending: THREE.AdditiveBlending,
			toneMapped: false,
			fog: false,
		});
		const miniTreeGarlandPoints = new THREE.Points(miniTreeGarlandGeometry, miniTreeGarlandMaterial);
		miniTreeGarlandPoints.name = 'Гирлянды ёлочек — ' + miniTreeCount + ' × ' + miniTreeLightsPerTree + ' огней';
		miniTreeGarlandPoints.frustumCulled = false;
		miniTreeGarlandPoints.renderOrder = 3;
		scene.add(miniTreeGarlandPoints);

		for (let t = 0; t < miniTreeCount; t++) {
			for (let part = 0; part < 2; part++) {
				const localStart = part === 0 ? 0 : miniTreeInnerLights;
				const localCount = part === 0 ? miniTreeInnerLights : miniTreeSpiralLights;
				if (localCount < 2) continue;
				const wireGeometry = new THREE.BufferGeometry();
				wireGeometry.setAttribute('position', miniTreeGarlandPositionAttribute);
				wireGeometry.setAttribute('color', miniTreeGarlandColorAttribute);
				wireGeometry.setDrawRange(t * miniTreeLightsPerTree + localStart, localCount);
				const wire = new THREE.Line(wireGeometry, garlandWireMaterial);
				wire.frustumCulled = false;
				wire.renderOrder = 2;
				scene.add(wire);
			}
		}

		// --- Сценические прожектора между ёлочками ---------------------------
		// В каждом промежутке между соседними ёлочками стоит прожектор на
		// стойке. SpotLight действительно подсвечивает буквы, а полупрозрачный
		// конус показывает луч в воздухе: небо — это фон, его геометрией
		// осветить нельзя, поэтому свет в небе рисует сам луч.
		const spotFixtures = [];
		let spotlightTextCount = 0;
		let spotlightGain = 1.6;
		const spotUp = new THREE.Vector3(0, 1, 0);
		const spotDirection = new THREE.Vector3();
		const spotHeadPivot = new THREE.Vector3();
		const spotLensPosition = new THREE.Vector3();
		const spotAimPoint = new THREE.Vector3();
		const spotWobbleGoal = new THREE.Vector3();
		const spotCameraForward = new THREE.Vector3();
		const spotLensWhite = new THREE.Color(0xffffff);
		const spotBeamGeometry = new THREE.CylinderGeometry(0, 1, 1, 32, 1, true);
		spotBeamGeometry.translate(0, -0.5, 0);
		spotBeamGeometry.rotateX(Math.PI);

		const spotMetalDark = new THREE.MeshStandardMaterial({
			color: 0x08111d,
			roughness: 0.3,
			metalness: 0.86,
			envMapIntensity: 0.95,
		});
		const spotMetalBright = new THREE.MeshStandardMaterial({
			color: 0x7f97b1,
			roughness: 0.24,
			metalness: 0.96,
			envMapIntensity: 1.15,
		});
		const spotBaseGeometry = new THREE.CylinderGeometry(0.27, 0.33, 0.12, 24);
		const spotStemHeight = CFG.spotlightHeadY - 0.12;
		const spotStemGeometry = new THREE.CylinderGeometry(0.032, 0.043, spotStemHeight, 12);
		const spotCollarGeometry = new THREE.TorusGeometry(0.055, 0.018, 8, 18);
		const spotJointGeometry = new THREE.SphereGeometry(0.08, 12, 10);
		const spotHousingGeometry = new THREE.CylinderGeometry(0.185, 0.225, 0.44, 24);
		const spotRimGeometry = new THREE.TorusGeometry(0.188, 0.022, 8, 24);
		const spotLensGeometry = new THREE.CircleGeometry(0.155, 24);
		const spotKnobGeometry = new THREE.CylinderGeometry(0.05, 0.05, 0.055, 14);
		const spotHitHeight = CFG.spotlightHeadY + 0.5;
		const spotHitGeometry = new THREE.BoxGeometry(0.92, spotHitHeight, 0.92);

		const spotBeamVertexShader = [
			'varying vec3 vViewNormal;',
			'varying vec3 vViewDirection;',
			'varying float vAlong;',
			'void main() {',
			'  vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);',
			'  vViewNormal = normalize(normalMatrix * normal);',
			'  vViewDirection = normalize(-viewPosition.xyz);',
			'  vAlong = position.y;',
			'  gl_Position = projectionMatrix * viewPosition;',
			'}',
		].join('\n');

		const spotBeamFragmentShader = [
			'uniform vec3 uColor;',
			'uniform float uOpacity;',
			'uniform float uTime;',
			'uniform float uPhase;',
			'uniform float uAxisFade;',
			'varying vec3 vViewNormal;',
			'varying vec3 vViewDirection;',
			'varying float vAlong;',
			'void main() {',
			'  float facing = abs(dot(normalize(vViewNormal), normalize(vViewDirection)));',
			'  float body = pow(facing, 1.7);',
			'  float alongFade = smoothstep(0.0, 0.04, vAlong) *',
			'    (1.0 - smoothstep(0.78, 1.0, vAlong));',
			'  float dust = 0.9 + 0.1 * sin(vAlong * 23.0 - uTime * 1.7 + uPhase);',
			'  float strength = body * alongFade * dust * uOpacity * uAxisFade;',
			'  gl_FragColor = vec4(uColor * strength, 1.0);',
			'}',
		].join('\n');

		function randomSpotTarget(mode, out) {
			if (mode === 'text') {
				const side = Math.random() < 0.5 ? -1 : 1;
				return out.set(
					side * randRange(1.05, CFG.spotlightTextHalfWidth),
					randRange(CFG.spotlightTextYMin, CFG.spotlightTextYMax),
					randRange(-0.5, 0.5)
				);
			}
			const azimuth = Math.random() * TAU;
			const radius = randRange(CFG.spotlightSkyRadiusMin, CFG.spotlightSkyRadiusMax);
			return out.set(
				Math.sin(azimuth) * radius,
				randRange(CFG.spotlightSkyYMin, CFG.spotlightSkyYMax),
				Math.cos(azimuth) * radius
			);
		}

		const initialTextTargets = [
			[-1.85, 3.75, 0.1],
			[1.75, 2.05, -0.18],
			[2.1, 1.5, 0.12],
		];
		let initialTextTargetIndex = 0;

		for (let i = 0; i < miniTreeCount; i++) {
			const angle = 0.64 + ((i + 1) * TAU) / miniTreeCount;
			const x = Math.sin(angle) * miniTreeRingRadius;
			const z = Math.cos(angle) * miniTreeRingRadius;
			const color = new THREE.Color(CFG.spotlightColors[i % CFG.spotlightColors.length]);

			const fixtureGroup = new THREE.Group();
			fixtureGroup.name = 'Сценический прожектор ' + (i + 1);
			fixtureGroup.position.set(x, 0, z);
			scene.add(fixtureGroup);

			const base = new THREE.Mesh(spotBaseGeometry, spotMetalDark);
			base.position.y = 0.06;
			base.castShadow = true;
			base.receiveShadow = true;
			fixtureGroup.add(base);

			const stem = new THREE.Mesh(spotStemGeometry, spotMetalDark);
			stem.position.y = 0.12 + spotStemHeight / 2;
			stem.castShadow = true;
			fixtureGroup.add(stem);

			const collar = new THREE.Mesh(spotCollarGeometry, spotMetalBright);
			collar.rotation.x = Math.PI / 2;
			collar.position.y = CFG.spotlightHeadY - 0.34;
			fixtureGroup.add(collar);

			const joint = new THREE.Mesh(spotJointGeometry, spotMetalBright);
			joint.position.y = CFG.spotlightHeadY;
			fixtureGroup.add(joint);

			const head = new THREE.Group();
			head.name = 'Голова прожектора ' + (i + 1);
			head.position.y = CFG.spotlightHeadY;
			fixtureGroup.add(head);

			const housing = new THREE.Mesh(spotHousingGeometry, spotMetalDark);
			housing.castShadow = true;
			head.add(housing);

			const leftKnob = new THREE.Mesh(spotKnobGeometry, spotMetalBright);
			leftKnob.rotation.z = Math.PI / 2;
			leftKnob.position.x = -0.225;
			head.add(leftKnob);

			const rightKnob = new THREE.Mesh(spotKnobGeometry, spotMetalBright);
			rightKnob.rotation.z = Math.PI / 2;
			rightKnob.position.x = 0.225;
			head.add(rightKnob);

			const rimMaterial = new THREE.MeshBasicMaterial({
				color: color.clone(),
				toneMapped: false,
				fog: false,
			});
			const rim = new THREE.Mesh(spotRimGeometry, rimMaterial);
			rim.rotation.x = Math.PI / 2;
			rim.position.y = 0.226;
			head.add(rim);

			const lensMaterial = new THREE.MeshBasicMaterial({
				color: color.clone().lerp(spotLensWhite, 0.35),
				toneMapped: false,
				fog: false,
			});
			const lens = new THREE.Mesh(spotLensGeometry, lensMaterial);
			lens.rotation.x = -Math.PI / 2;
			lens.position.y = 0.228;
			head.add(lens);

			const glowMaterial = new THREE.SpriteMaterial({
				map: garlandTexture,
				color: color,
				transparent: true,
				opacity: 0.28,
				blending: THREE.AdditiveBlending,
				depthWrite: false,
				depthTest: true,
				toneMapped: false,
				fog: false,
			});
			const glow = new THREE.Sprite(glowMaterial);
			glow.position.y = 0.27;
			glow.scale.set(0.5, 0.5, 1);
			glow.renderOrder = 5;
			head.add(glow);

			const beamUniforms = {
				uColor: { value: color.clone() },
				uOpacity: { value: 0 },
				uTime: { value: 0 },
				uAxisFade: { value: 1 },
				uPhase: { value: randRange(0, TAU) },
			};
			const beamMaterial = new THREE.ShaderMaterial({
				uniforms: beamUniforms,
				vertexShader: spotBeamVertexShader,
				fragmentShader: spotBeamFragmentShader,
				transparent: true,
				depthWrite: false,
				depthTest: true,
				blending: THREE.AdditiveBlending,
				side: THREE.DoubleSide,
				toneMapped: false,
				fog: false,
			});
			const beam = new THREE.Mesh(spotBeamGeometry, beamMaterial);
			beam.position.y = CFG.spotlightLensOffset;
			beam.frustumCulled = false;
			beam.renderOrder = 2;
			head.add(beam);

			// Невидимый объём вокруг стойки и головы: по нему удобно
			// попадать в прожектор, даже когда луч уходит в небо.
			const spotHit = new THREE.Mesh(spotHitGeometry, hiddenTreeHitMaterial);
			spotHit.name = 'Зона клика прожектора ' + (i + 1);
			spotHit.position.y = spotHitHeight / 2;
			spotHit.visible = false;
			spotHit.userData.easterEgg = 'lighting';
			fixtureGroup.add(spotHit);

			const target = new THREE.Object3D();
			target.name = 'Цель прожектора ' + (i + 1);
			scene.add(target);

			const light = new THREE.SpotLight(color, CFG.spotlightIntensity, 32, CFG.spotlightBeamAngle * 1.08, 0.86, 2);
			light.name = 'Свет прожектора ' + (i + 1);
			light.castShadow = false;
			light.target = target;
			scene.add(light);

			const initialMode = i % 3 === 0 ? 'text' : 'sky';
			if (initialMode === 'text') {
				const textTarget = initialTextTargets[initialTextTargetIndex % initialTextTargets.length];
				initialTextTargetIndex++;
				spotAimPoint.set(textTarget[0], textTarget[1], textTarget[2]);
				spotlightTextCount++;
			} else {
				randomSpotTarget('sky', spotAimPoint);
			}

			spotFixtures.push({
				fixtureGroup: fixtureGroup,
				head: head,
				hitTarget: spotHit,
				beam: beam,
				beamMaterial: beamMaterial,
				beamUniforms: beamUniforms,
				glowMaterial: glowMaterial,
				rimMaterial: rimMaterial,
				lensMaterial: lensMaterial,
				rimColor: color.clone(),
				lensColor: color.clone().lerp(spotLensWhite, 0.35),
				light: light,
				lightTarget: target,
				mode: initialMode,
				goal: spotAimPoint.clone(),
				currentTarget: spotAimPoint.clone(),
				beamLength:
					initialMode === 'sky'
						? CFG.spotlightBeamLengthSky
						: Math.max(
								1.5,
								spotAimPoint.distanceTo(new THREE.Vector3(x, CFG.spotlightHeadY, z)) + CFG.spotlightBeamTextPad
							),
				beamOpacity: initialMode === 'text' ? CFG.spotlightBeamOpacityText : CFG.spotlightBeamOpacitySky,
				retargetTimer: randRange(0.35, 1.6),
				steerSpeed: randRange(0.9, 1.25),
				phase: randRange(0, TAU),
				wobblePhase: [randRange(0, TAU), randRange(0, TAU), randRange(0, TAU)],
				wobbleSpeed: [randRange(1.0, 1.9), randRange(0.8, 1.6), randRange(0.9, 1.75)],
			});
		}

		function updateSpotlights(time, dt, beat) {
			const beamResponse = 1 - Math.exp(-dt * 4.5);
			const opacityResponse = 1 - Math.exp(-dt * 3.6);
			const beatLevel = clamp(beat, 0, 1);
			camera.getWorldDirection(spotCameraForward);

			for (let i = 0; i < spotFixtures.length; i++) {
				const fixture = spotFixtures[i];
				fixture.retargetTimer -= dt;

				if (fixture.retargetTimer <= 0) {
					let nextMode = Math.random() < CFG.spotlightSkyShare ? 'sky' : 'text';
					if (fixture.mode === 'text') spotlightTextCount--;
					if (nextMode === 'text' && spotlightTextCount >= CFG.spotlightMaxText) {
						nextMode = 'sky';
					}
					if (nextMode === 'sky' && spotlightTextCount < CFG.spotlightMinText) {
						nextMode = 'text';
					}
					if (nextMode === 'text') spotlightTextCount++;
					fixture.mode = nextMode;
					randomSpotTarget(nextMode, fixture.goal);
					fixture.retargetTimer =
						nextMode === 'text'
							? randRange(CFG.spotlightRetargetTextMin, CFG.spotlightRetargetTextMax)
							: randRange(CFG.spotlightRetargetSkyMin, CFG.spotlightRetargetSkyMax);
				}

				const wobble = fixture.mode === 'text' ? CFG.spotlightTextWobble : CFG.spotlightSkyWobble;
				spotWobbleGoal.copy(fixture.goal);
				spotWobbleGoal.x += Math.sin(time * fixture.wobbleSpeed[0] + fixture.wobblePhase[0]) * wobble;
				spotWobbleGoal.y += Math.sin(time * fixture.wobbleSpeed[1] + fixture.wobblePhase[1]) * wobble * 0.62;
				spotWobbleGoal.z += Math.sin(time * fixture.wobbleSpeed[2] + fixture.wobblePhase[2]) * wobble;
				if (fixture.mode === 'text') {
					spotWobbleGoal.x = clamp(spotWobbleGoal.x, -CFG.spotlightTextHalfWidth, CFG.spotlightTextHalfWidth);
					spotWobbleGoal.y = clamp(spotWobbleGoal.y, CFG.spotlightTextYMin, CFG.spotlightTextYMax);
					spotWobbleGoal.z = clamp(spotWobbleGoal.z, -0.6, 0.6);
				}
				fixture.currentTarget.lerp(spotWobbleGoal, 1 - Math.exp(-dt * CFG.spotlightSteerSpeed * fixture.steerSpeed));

				spotHeadPivot.set(fixture.fixtureGroup.position.x, CFG.spotlightHeadY, fixture.fixtureGroup.position.z);
				spotDirection.copy(fixture.currentTarget).sub(spotHeadPivot).normalize();
				fixture.head.quaternion.setFromUnitVectors(spotUp, spotDirection);
				spotLensPosition.copy(spotHeadPivot).addScaledVector(spotDirection, CFG.spotlightLensOffset);

				fixture.light.position.copy(spotLensPosition);
				fixture.lightTarget.position.copy(fixture.currentTarget);
				fixture.light.intensity =
					CFG.spotlightIntensity * (0.88 + beatLevel * 0.24) * spotlightGain * introFx.spotlights;
				const lampLevel = (0.12 + 0.88 * spotlightGain) * introFx.spotlights;
				fixture.rimMaterial.color.copy(fixture.rimColor).multiplyScalar(lampLevel);
				fixture.lensMaterial.color.copy(fixture.lensColor).multiplyScalar(lampLevel);

				const targetDistance = spotLensPosition.distanceTo(fixture.currentTarget);
				const desiredLength =
					fixture.mode === 'sky'
						? CFG.spotlightBeamLengthSky
						: Math.max(1.5, targetDistance + CFG.spotlightBeamTextPad);
				fixture.beamLength += (desiredLength - fixture.beamLength) * beamResponse;

				const desiredOpacity = fixture.mode === 'text' ? CFG.spotlightBeamOpacityText : CFG.spotlightBeamOpacitySky;
				fixture.beamOpacity += (desiredOpacity - fixture.beamOpacity) * opacityResponse;

				const beamRadius = Math.tan(CFG.spotlightBeamAngle) * fixture.beamLength;
				fixture.beam.scale.set(beamRadius, fixture.beamLength, beamRadius);
				fixture.beamUniforms.uTime.value = time;
				const axisAlignment = Math.abs(spotDirection.dot(spotCameraForward));
				fixture.beamUniforms.uAxisFade.value = 1 - 0.85 * smoothStep(0.86, 0.998, axisAlignment);
				fixture.beamUniforms.uOpacity.value =
					fixture.beamOpacity * (0.94 + beatLevel * 0.2) * spotlightGain * introFx.spotlights;
				fixture.glowMaterial.opacity =
					(0.26 + beatLevel * 0.1 + Math.sin(time * 2.3 + fixture.phase) * 0.025) * spotlightGain * introFx.spotlights;
			}
		}

		// --- Летающие сани: Grab3D (CC0) + олени vinish.dev (CC BY 4.0) ------
		// Сани и Дед Мороз — реалистичные модели Grab3D (CC0 1.0); олени —
		// анимированная модель vinish.dev с клипами Idle, Walk и Run.
		const sleighOrbit = new THREE.Group();
		sleighOrbit.name = 'Летающие сани с Дедом Морозом и упряжкой оленей';
		scene.add(sleighOrbit);

		const sleighModel = new THREE.Group();
		sleighModel.scale.setScalar(CFG.sleighModelScale);
		sleighOrbit.add(sleighModel);

		const sleighTilt = new THREE.Group();
		sleighTilt.name = 'Наклон саней';
		sleighTilt.rotation.x = -0.035;
		sleighTilt.rotation.z = CFG.sleighBank;
		sleighModel.add(sleighTilt);

		const sleighDeer = [];
		let sleighRelativeAngle = -1.1;

		const sleighHarnessMaterial = new THREE.MeshStandardMaterial({
			color: 0xf1c66b,
			roughness: 0.28,
			metalness: 0.78,
			emissive: 0x5d3406,
			emissiveIntensity: 0.22,
			envMapIntensity: 1.1,
		});
		function addHarnessTrace(from, to, sag) {
			const mid = from.clone().lerp(to, 0.5);
			mid.y -= sag;
			const curve = new THREE.CatmullRomCurve3([from, mid, to]);
			const trace = new THREE.Mesh(new THREE.TubeGeometry(curve, 18, 0.024, 5, false), sleighHarnessMaterial);
			sleighTilt.add(trace);
		}

		if (sleighModels && sleighModels.sleigh && sleighModels.santa && sleighModels.reindeer) {
			// Четыре оленя идут двумя парами. Координаты уже сдвинуты так, чтобы
			// центр всей упряжки (сани + оленья четвёрка) совпадал с центром орбиты.
			const reindeerX = 0.55;
			const rearDeerZ = 0.65;
			const frontDeerZ = 1.55;
			const sledZ = -1.3;
			const santaZ = -1.65;

			const sled = sleighModels.sleigh;
			// Модель саней вытянута по X; поворачиваем её носом вперёд, к оленям.
			sled.rotation.y = -Math.PI / 2;
			sled.position.set(0, 0, sledZ);
			sled.traverse(function (child) {
				if (!child.isMesh) return;
				child.castShadow = true;
				child.receiveShadow = false;
				if (child.material && child.material.isMeshStandardMaterial) {
					child.material.envMapIntensity = 1.0;
				}
			});
			sleighTilt.add(sled);

			const santa = sleighModels.santa;
			poseSantaForSleigh(santa);
			santa.position.set(0, -0.2, santaZ);
			santa.traverse(function (child) {
				if (!child.isMesh && !child.isSkinnedMesh) return;
				// У скиннинга исходный bounding box не совпадает с позой,
				// поэтому отключаем отсечение по нему.
				child.frustumCulled = false;
				child.castShadow = true;
				child.receiveShadow = false;
				if (child.material && child.material.isMeshStandardMaterial) {
					child.material.envMapIntensity = 1.0;
				}
			});
			sleighTilt.add(santa);

			// Светлые пятна на шерсти и настройка теней для всех копий оленей.
			applyReindeerSpots(sleighModels.reindeer);
			sleighModels.reindeer.traverse(function (child) {
				if (!child.isMesh) return;
				child.frustumCulled = false;
				child.castShadow = true;
				child.receiveShadow = false;
				if (child.material && child.material.isMeshStandardMaterial) {
					child.material.envMapIntensity = 0.95;
				}
			});

			const reindeerClips = sleighModels.reindeerAnimations || [];
			const runClip =
				reindeerClips.find(function (clip) {
					return /^run$/i.test(clip.name);
				}) ||
				reindeerClips.find(function (clip) {
					return /run/i.test(clip.name);
				}) ||
				reindeerClips[0] ||
				null;

			for (let i = 0; i < 4; i++) {
				const deer = sleighModels.reindeer.clone(true);
				const side = i % 2 === 0 ? -1 : 1;
				const rowZ = i < 2 ? rearDeerZ : frontDeerZ;
				deer.position.set(side * reindeerX, 0, rowZ);

				let mixer = null;
				let runAction = null;
				if (runClip) {
					mixer = new THREE.AnimationMixer(deer);
					runAction = mixer.clipAction(runClip);
					runAction.setLoop(THREE.LoopRepeat, Infinity);
					runAction.clampWhenFinished = false;
					runAction.timeScale = 1.02 + i * 0.045;
					runAction.play();
					// Разносим фазы бега, чтобы олени не двигались синхронно.
					runAction.time = ((i * 0.37) % 1) * runClip.duration;
					mixer.update(0);
				}

				sleighTilt.add(deer);
				sleighDeer.push({
					group: deer,
					baseY: 0,
					phase: i * 1.2,
					mixer: mixer,
					runAction: runAction,
				});
			}

			// Вожжи: от рук Деда Мороза к ближней паре, затем от неё к передней.
			sleighOrbit.updateWorldMatrix(true, true);
			const leftHand = santa.getObjectByName('LeftHand');
			const rightHand = santa.getObjectByName('RightHand');
			const leftReinStart = leftHand
				? sleighTilt.worldToLocal(leftHand.getWorldPosition(new THREE.Vector3()))
				: new THREE.Vector3(-0.3, 0.8, sledZ);
			const rightReinStart = rightHand
				? sleighTilt.worldToLocal(rightHand.getWorldPosition(new THREE.Vector3()))
				: new THREE.Vector3(0.3, 0.8, sledZ);
			const collarY = 1.22;
			const collarZ = 0.38;
			const rearLeftCollar = new THREE.Vector3(-reindeerX, collarY, rearDeerZ + collarZ);
			const rearRightCollar = new THREE.Vector3(reindeerX, collarY, rearDeerZ + collarZ);
			const frontLeftCollar = new THREE.Vector3(-reindeerX, collarY, frontDeerZ + collarZ);
			const frontRightCollar = new THREE.Vector3(reindeerX, collarY, frontDeerZ + collarZ);
			addHarnessTrace(leftReinStart, rearLeftCollar, 0.24);
			addHarnessTrace(rightReinStart, rearRightCollar, 0.24);
			addHarnessTrace(rearLeftCollar, frontLeftCollar, 0.1);
			addHarnessTrace(rearRightCollar, frontRightCollar, 0.1);
		} else {
			console.warn('Модели новогодней упряжки не загрузились — сцена останется без саней.');
		}

		sleighOrbit.position.set(
			Math.sin(CFG.orbitStartAngle + sleighRelativeAngle) * CFG.sleighOrbitRadius,
			CFG.sleighHeight,
			Math.cos(CFG.orbitStartAngle + sleighRelativeAngle) * CFG.sleighOrbitRadius
		);
		sleighOrbit.rotation.y = CFG.orbitStartAngle + sleighRelativeAngle + Math.PI / 2;
		// Сани появляются только вместе с началом сцены, а не в заставке.
		sleighOrbit.visible = false;
		let sleighArrivalElapsed = 0;
		let sleighArrived = false;

		function updateSleigh(time, dt) {
			if (!sleighOrbit.visible) {
				sleighOrbit.visible = true;
				for (let i = 0; i < sleighTrailLayers.length; i++) {
					sleighTrailLayers[i].points.visible = true;
				}
			}

			sleighRelativeAngle += (dt * TAU) / CFG.sleighOrbitSeconds;
			const angle = orbit.autoAngle + sleighRelativeAngle;
			let radius = CFG.sleighOrbitRadius;
			let height = CFG.sleighHeight;
			let arrival = 1;
			if (!sleighArrived) {
				sleighArrivalElapsed += dt;
				const progress = clamp(sleighArrivalElapsed / CFG.sleighArrivalSeconds, 0, 1);
				arrival = smootherStep(progress);
				radius = lerp(CFG.sleighArrivalRadius, CFG.sleighOrbitRadius, arrival);
				height = lerp(CFG.sleighArrivalHeight, CFG.sleighHeight, arrival);
				if (progress >= 1) sleighArrived = true;
			}
			const bob = Math.sin((time * TAU) / CFG.sleighBobSeconds) * CFG.sleighBobAmplitude * arrival;
			sleighOrbit.position.set(
				Math.sin(angle) * radius,
				height + bob,
				Math.cos(angle) * radius
			);
			sleighOrbit.rotation.y = angle + Math.PI / 2;
			sleighTilt.rotation.z =
				CFG.sleighBank + Math.sin((time * TAU) / CFG.sleighSwaySeconds + 0.6) * CFG.sleighSwayAmplitude;

			const gallop = time * 7.6;
			for (let i = 0; i < sleighDeer.length; i++) {
				const deer = sleighDeer[i];
				deer.group.position.y = deer.baseY + Math.sin(gallop + deer.phase) * 0.018;
				deer.group.rotation.x = -0.03 + Math.sin(gallop + deer.phase + 0.8) * 0.025;
				if (deer.mixer) {
					deer.mixer.update(dt);
				}
			}
		}

		// --- След за санями: звёзды, искры и мягкое сияние -------------------
		// Три слоя частиц живут по общим правилам, но с разными характерами:
		// крупные звёзды образуют основную нить, мелкая пыль рассыпается
		// широким облаком, а мягкое сияние подсвечивает след изнутри.
		const sleighTrailEnabled = Boolean(
			sleighModels && sleighModels.sleigh && sleighModels.santa && sleighModels.reindeer
		);

		// Пара цветов задаёт переход: у саней частица тёплая, а на излёте
		// уходит в холодный или более насыщенный оттенок.
		const sleighTrailPalette = [
			{ from: [1.0, 0.82, 0.36], to: [1.0, 0.55, 0.18] },
			{ from: [1.0, 0.9, 0.62], to: [0.55, 0.82, 1.0] },
			{ from: [0.72, 0.88, 1.0], to: [0.5, 0.38, 1.0] },
			{ from: [1.0, 0.72, 0.78], to: [0.95, 0.32, 0.68] },
			{ from: [0.72, 0.92, 0.86], to: [0.3, 0.95, 0.8] },
		];
		const sleighTrailDustPalette = [
			{ from: [1.0, 0.9, 0.55], to: [1.0, 0.65, 0.25] },
			{ from: [1.0, 0.95, 0.8], to: [0.55, 0.85, 1.0] },
			{ from: [0.85, 0.95, 1.0], to: [0.45, 0.65, 1.0] },
			{ from: [1.0, 0.8, 0.88], to: [1.0, 0.4, 0.75] },
			{ from: [0.85, 0.95, 0.85], to: [0.45, 1.0, 0.82] },
			{ from: [1.0, 0.9, 0.6], to: [1.0, 0.75, 0.5] },
		];
		const sleighTrailAuraPalette = [
			{ from: [1.0, 0.72, 0.35], to: [0.5, 0.72, 1.0] },
			{ from: [0.72, 0.85, 1.0], to: [0.85, 0.55, 1.0] },
			{ from: [1.0, 0.68, 0.78], to: [0.55, 0.9, 1.0] },
		];

		const sleighTrailStarTexture = makeTrailStarTexture();
		sleighTrailStarTexture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
		const sleighTrailDustTexture = makeFireworkEmberTexture();
		const sleighTrailAuraTexture = makeGlowTexture();

		function createSleighTrailLayer(options) {
			const max = Math.max(1, Number(options.max) || 1);
			const positions = new Float32Array(max * 3);
			const colors = new Float32Array(max * 3);
			const particles = [];
			for (let i = 0; i < max; i++) {
				particles.push({
					active: false,
					x: 0,
					y: 0,
					z: 0,
					vx: 0,
					vy: 0,
					vz: 0,
					age: 0,
					life: 1,
					phase: 0,
					twinkleSpeed: 4,
					twinkleMin: 0.6,
					twinkleAmp: 0.4,
					intensity: 1,
					r: 1,
					g: 1,
					b: 1,
					r2: 1,
					g2: 1,
					b2: 1,
					drag: 0.4,
					gravity: 0.07,
					scatterX: 0,
					scatterY: 0,
					scatterZ: 0,
				});
			}

			const geometry = new THREE.BufferGeometry();
			const positionAttribute = new THREE.BufferAttribute(positions, 3);
			positionAttribute.setUsage(THREE.DynamicDrawUsage);
			const colorAttribute = new THREE.BufferAttribute(colors, 3);
			colorAttribute.setUsage(THREE.DynamicDrawUsage);
			geometry.setAttribute('position', positionAttribute);
			geometry.setAttribute('color', colorAttribute);

			const material = new THREE.PointsMaterial({
				color: 0xffffff,
				size: options.size,
				map: options.texture,
				transparent: true,
				opacity: options.opacity !== undefined ? options.opacity : 1,
				alphaTest: 0.01,
				depthWrite: false,
				sizeAttenuation: true,
				vertexColors: true,
				blending: THREE.AdditiveBlending,
				toneMapped: false,
				fog: false,
			});
			const points = new THREE.Points(geometry, material);
			points.name = options.name;
			points.frustumCulled = false;
			points.visible = false;
			points.renderOrder = options.renderOrder;
			scene.add(points);

			return {
				max: max,
				particles: particles,
				positions: positions,
				colors: colors,
				positionAttribute: positionAttribute,
				colorAttribute: colorAttribute,
				material: material,
				points: points,
				cursor: 0,
				accumulator: 0,
				spawnRate: options.spawnRate,
				lifeMin: options.lifeMin,
				lifeMax: options.lifeMax,
				palette: options.palette,
				spawnSpread: options.spawnSpread,
				backSpeed: options.backSpeed,
				sideSpread: options.sideSpread,
				lift: options.lift,
				jitter: options.jitter,
				scatter: options.scatter,
				scatterLift: options.scatterLift,
				drag: options.drag,
				gravity: options.gravity,
				twinkleSpeed: options.twinkleSpeed,
				twinkleMin: options.twinkleMin,
				twinkleAmp: options.twinkleAmp,
				intensity: options.intensity,
				fadeIn: options.fadeIn,
				fadePower: options.fadePower,
			};
		}

		function spawnSleighTrailParticle(layer, emitter, back, side) {
			const particle = layer.particles[layer.cursor];
			layer.cursor = (layer.cursor + 1) % layer.max;

			const spread = layer.spawnSpread;
			particle.x = emitter.x + (Math.random() - 0.5) * spread;
			particle.y = emitter.y + (Math.random() - 0.5) * spread * 0.7;
			particle.z = emitter.z + (Math.random() - 0.5) * spread;

			const backSpeed = randRange(layer.backSpeed[0], layer.backSpeed[1]);
			const sideSpeed = randRange(-layer.sideSpread, layer.sideSpread);
			const liftSpeed = randRange(layer.lift[0], layer.lift[1]);
			const jitter = layer.jitter;
			particle.vx = back.x * backSpeed + side.x * sideSpeed + randRange(-jitter, jitter);
			particle.vy = liftSpeed + randRange(-jitter, jitter);
			particle.vz = back.z * backSpeed + side.z * sideSpeed + randRange(-jitter, jitter);

			// Постоянная расталкивающая сила заставляет облако расширяться
			// по мере удаления от саней, а не оставаться ровной струёй.
			particle.scatterX = randRange(-layer.scatter, layer.scatter);
			particle.scatterY = randRange(-layer.scatter, layer.scatter) + layer.scatterLift;
			particle.scatterZ = randRange(-layer.scatter, layer.scatter);
			particle.drag = layer.drag * randRange(0.85, 1.15);
			particle.gravity = layer.gravity * randRange(0.8, 1.2);

			particle.age = 0;
			particle.life = randRange(layer.lifeMin, layer.lifeMax);
			particle.phase = Math.random() * TAU;
			particle.twinkleSpeed = randRange(layer.twinkleSpeed[0], layer.twinkleSpeed[1]);
			particle.twinkleMin = layer.twinkleMin;
			particle.twinkleAmp = layer.twinkleAmp;
			particle.intensity = randRange(layer.intensity[0], layer.intensity[1]);

			const pair = layer.palette[Math.floor(Math.random() * layer.palette.length)];
			particle.r = pair.from[0];
			particle.g = pair.from[1];
			particle.b = pair.from[2];
			particle.r2 = pair.to[0];
			particle.g2 = pair.to[1];
			particle.b2 = pair.to[2];
			particle.active = true;
		}

		function updateSleighTrailLayer(layer, time, dt, left, right, back, side) {
			const spawnRate = Math.max(0, layer.spawnRate);
			layer.accumulator += dt * spawnRate;
			const maxAccumulator = Math.max(1, spawnRate * 0.12);
			if (layer.accumulator > maxAccumulator) {
				layer.accumulator = maxAccumulator;
			}
			while (layer.accumulator >= 1) {
				layer.accumulator -= 1;
				const emitter = Math.random() < 0.5 ? left : right;
				spawnSleighTrailParticle(layer, emitter, back, side);
			}

			for (let i = 0; i < layer.max; i++) {
				const particle = layer.particles[i];
				const offset = i * 3;
				if (!particle.active) continue;

				particle.age += dt;
				if (particle.age >= particle.life) {
					particle.active = false;
					layer.colors[offset] = 0;
					layer.colors[offset + 1] = 0;
					layer.colors[offset + 2] = 0;
					continue;
				}

				const localDrag = Math.exp(-dt * particle.drag);
				particle.vx = (particle.vx + particle.scatterX * dt) * localDrag;
				particle.vz = (particle.vz + particle.scatterZ * dt) * localDrag;
				particle.vy = (particle.vy + particle.scatterY * dt) * localDrag - particle.gravity * dt;
				particle.x += particle.vx * dt;
				particle.y += particle.vy * dt;
				particle.z += particle.vz * dt;

				const progress = particle.age / particle.life;
				const fadeIn = layer.fadeIn > 0 ? clamp(progress / layer.fadeIn, 0, 1) : 1;
				const fade = Math.pow(1 - progress, layer.fadePower);
				const twinkle =
					particle.twinkleMin + particle.twinkleAmp * Math.sin(time * particle.twinkleSpeed + particle.phase);
				const brightness = fadeIn * fade * Math.max(0, twinkle) * particle.intensity;
				const colorShift = smoothStep(0.22, 0.9, progress);
				const r = particle.r + (particle.r2 - particle.r) * colorShift;
				const g = particle.g + (particle.g2 - particle.g) * colorShift;
				const b = particle.b + (particle.b2 - particle.b) * colorShift;

				layer.positions[offset] = particle.x;
				layer.positions[offset + 1] = particle.y;
				layer.positions[offset + 2] = particle.z;
				layer.colors[offset] = r * brightness;
				layer.colors[offset + 1] = g * brightness;
				layer.colors[offset + 2] = b * brightness;
			}

			layer.positionAttribute.needsUpdate = true;
			layer.colorAttribute.needsUpdate = true;
		}

		const sleighTrailLayers = [
			createSleighTrailLayer({
				name: 'След саней — звёзды',
				texture: sleighTrailStarTexture,
				max: CFG.sleighTrailParticles,
				spawnRate: CFG.sleighTrailSpawnRate,
				lifeMin: CFG.sleighTrailLifeMin,
				lifeMax: CFG.sleighTrailLifeMax,
				size: CFG.sleighTrailSize,
				palette: sleighTrailPalette,
				spawnSpread: 0.18,
				backSpeed: [0.04, 0.46],
				sideSpread: 0.92,
				lift: [-0.2, 0.46],
				jitter: 0.06,
				scatter: 0.46,
				scatterLift: 0.04,
				drag: 0.42,
				gravity: 0.07,
				twinkleSpeed: [3.2, 6.4],
				twinkleMin: 0.62,
				twinkleAmp: 0.38,
				intensity: [0.95, 1.35],
				fadeIn: 0.05,
				fadePower: 1.35,
				renderOrder: 5,
			}),
			createSleighTrailLayer({
				name: 'След саней — искры',
				texture: sleighTrailDustTexture,
				max: CFG.sleighTrailDustParticles,
				spawnRate: CFG.sleighTrailDustSpawnRate,
				lifeMin: CFG.sleighTrailDustLifeMin,
				lifeMax: CFG.sleighTrailDustLifeMax,
				size: CFG.sleighTrailDustSize,
				palette: sleighTrailDustPalette,
				spawnSpread: 0.28,
				backSpeed: [0.03, 0.34],
				sideSpread: 1.25,
				lift: [-0.25, 0.95],
				jitter: 0.12,
				scatter: 1.0,
				scatterLift: 0.08,
				drag: 0.8,
				gravity: 0.12,
				twinkleSpeed: [7, 14],
				twinkleMin: 0.38,
				twinkleAmp: 0.62,
				intensity: [1.0, 1.6],
				fadeIn: 0.025,
				fadePower: 1.22,
				renderOrder: 6,
			}),
			createSleighTrailLayer({
				name: 'След саней — сияние',
				texture: sleighTrailAuraTexture,
				max: CFG.sleighTrailAuraParticles,
				spawnRate: CFG.sleighTrailAuraSpawnRate,
				lifeMin: CFG.sleighTrailAuraLifeMin,
				lifeMax: CFG.sleighTrailAuraLifeMax,
				size: CFG.sleighTrailAuraSize,
				palette: sleighTrailAuraPalette,
				spawnSpread: 0.22,
				backSpeed: [0.02, 0.24],
				sideSpread: 0.5,
				lift: [-0.1, 0.35],
				jitter: 0.04,
				scatter: 0.2,
				scatterLift: 0.03,
				drag: 0.3,
				gravity: 0.018,
				twinkleSpeed: [1.1, 2.1],
				twinkleMin: 0.82,
				twinkleAmp: 0.18,
				intensity: [0.42, 0.8],
				fadeIn: 0.16,
				fadePower: 1.6,
				renderOrder: 4,
			}),
		];

		const sleighTrailEmitterLeft = new THREE.Vector3(-0.48, 0.42, -2.65);
		const sleighTrailEmitterRight = new THREE.Vector3(0.48, 0.42, -2.65);
		const sleighTrailLeftWorld = new THREE.Vector3();
		const sleighTrailRightWorld = new THREE.Vector3();
		const sleighTrailBack = new THREE.Vector3();
		const sleighTrailSide = new THREE.Vector3();

		function updateSleighTrail(time, dt) {
			if (!sleighTrailEnabled || !sleighTrailLayers.length) return;

			// Матрицы саней обновляем после их перемещения, чтобы эмиттеры
			// оказались ровно за кормой, с учётом наклона и покачивания.
			sleighOrbit.updateMatrixWorld(true);
			sleighTrailLeftWorld.copy(sleighTrailEmitterLeft);
			sleighTrailRightWorld.copy(sleighTrailEmitterRight);
			sleighTilt.localToWorld(sleighTrailLeftWorld);
			sleighTilt.localToWorld(sleighTrailRightWorld);
			sleighTrailBack.set(0, 0, -1).applyQuaternion(sleighOrbit.quaternion);
			sleighTrailSide.set(1, 0, 0).applyQuaternion(sleighOrbit.quaternion);

			for (let i = 0; i < sleighTrailLayers.length; i++) {
				updateSleighTrailLayer(
					sleighTrailLayers[i],
					time,
					dt,
					sleighTrailLeftWorld,
					sleighTrailRightWorld,
					sleighTrailBack,
					sleighTrailSide
				);
			}
		}

		// Палитры гирлянды. Первая — прежняя радуга, остальные включаются
		// пасхальным кликом по звёздам ёлочек или табличке над ёлкой.
		const garlandPalettes = [
			{ name: 'Радуга', rainbow: true },
			{
				name: 'Золото и изумруд',
				colors: [
					[1.0, 0.62, 0.2],
					[1.0, 0.86, 0.43],
					[0.36, 0.95, 0.5],
					[0.06, 0.62, 0.28],
					[1.0, 0.28, 0.25],
					[1.0, 0.72, 0.3],
				],
			},
			{
				name: 'Северное сияние',
				colors: [
					[0.28, 0.78, 1.0],
					[0.55, 0.45, 1.0],
					[0.32, 1.0, 0.85],
					[0.85, 0.92, 1.0],
					[0.2, 0.48, 1.0],
					[0.28, 0.78, 1.0],
				],
			},
		];
		let garlandPaletteIndex = 0;
		const garlandPaletteColor = new THREE.Color();

		function sampleGarlandPalette(u) {
			const palette = garlandPalettes[garlandPaletteIndex];
			const wrapped = ((u % 1) + 1) % 1;
			if (palette.rainbow) {
				garlandPaletteColor.setHSL(wrapped, 0.95, 0.58);
				return garlandPaletteColor;
			}

			const stops = palette.colors;
			const scaled = wrapped * stops.length;
			const index = Math.floor(scaled) % stops.length;
			const next = (index + 1) % stops.length;
			const t = scaled - Math.floor(scaled);
			const from = stops[index];
			const to = stops[next];
			garlandPaletteColor.setRGB(
				from[0] + (to[0] - from[0]) * t,
				from[1] + (to[1] - from[1]) * t,
				from[2] + (to[2] - from[2]) * t
			);
			return garlandPaletteColor;
		}

		function updateGarland(pulse, time, dt) {
			const beat = clamp(pulse, 0, 1);
			const glow = introFx.glow;

			for (let i = 0; i < garlandLightCount; i++) {
				const phase = garlandPhases[i];
				const twinkle = 0.5 + 0.5 * Math.sin(time * 3.9 + phase);
				const flash = twinkle * twinkle * twinkle;
				const chase = 0.5 + 0.5 * Math.sin(time * 2.15 - i * 0.42);
				const energy =
					clamp(0.2 + chase * 0.25 + flash * 0.28 + beat * (0.48 + chase * 0.82 + flash * 0.7), 0, 2.4) * glow;
				const u = (i / garlandLightCount + time * 0.045 + beat * 0.07) % 1;
				const color = sampleGarlandPalette(u);
				const offset = i * 3;
				garlandColors[offset] = color.r * energy;
				garlandColors[offset + 1] = color.g * energy;
				garlandColors[offset + 2] = color.b * energy;
			}

			garlandColorAttribute.needsUpdate = true;
			garlandMaterial.size = CFG.garlandSize * (1 + beat * 0.24);
			garlandWireMaterial.opacity = (0.16 + beat * 0.28) * glow;

			for (let i = 0; i < miniTreeGarlandLightCount; i++) {
				const phase = (i * 2.399963) % TAU;
				const twinkle = 0.5 + 0.5 * Math.sin(time * 3.9 + phase);
				const flash = twinkle * twinkle * twinkle;
				const chase = 0.5 + 0.5 * Math.sin(time * 2.15 - i * 0.42);
				const energy =
					clamp(0.2 + chase * 0.25 + flash * 0.28 + beat * (0.48 + chase * 0.82 + flash * 0.7), 0, 2.4) * glow;
				const localIndex = i % miniTreeLightsPerTree;
				const u = (localIndex / miniTreeLightsPerTree + time * 0.045 + beat * 0.07) % 1;
				const color = sampleGarlandPalette(u);
				const offset = i * 3;
				miniTreeGarlandColors[offset] = color.r * energy;
				miniTreeGarlandColors[offset + 1] = color.g * energy;
				miniTreeGarlandColors[offset + 2] = color.b * energy;
			}
			miniTreeGarlandColorAttribute.needsUpdate = true;
			miniTreeGarlandMaterial.size = CFG.treeGarlandSize * (1 + beat * 0.24);

			// Маленькие ёлочки подрастают вверх в такт ритму.
			const miniTreePulse = 1 + beat * 0.1;
			for (let t = 0; t < miniTreeGroups.length; t++) {
				miniTreeGroups[t].scale.y = miniTreePositions[t].scale * miniTreePulse;
			}
			for (let i = 0; i < miniTreeGarlandLightCount; i++) {
				const offset = i * 3;
				miniTreeGarlandPositions[offset + 1] =
					miniTreeBaseY + (miniTreeGarlandRestY[i] - miniTreeBaseY) * miniTreePulse;
			}
			miniTreeGarlandPositionAttribute.needsUpdate = true;

			// Главная гирлянда тянется вверх и пружинит на удар.
			const springDt = clamp(Number.isFinite(dt) ? dt : 1 / 60, 0, 0.05);
			const springTarget = beat * 0.16;
			const springAcceleration = (springTarget - garlandSpring.offset) * 120 - garlandSpring.velocity * 9;
			garlandSpring.velocity += springAcceleration * springDt;
			garlandSpring.offset += garlandSpring.velocity * springDt;
			garlandSpring.offset = clamp(garlandSpring.offset, -0.035, CFG.garlandSpringMax);
			garlandGroup.scale.y = 1 + garlandSpring.offset;

			if (miniTreeStarMaterial) {
				miniTreeStarMaterial.emissiveIntensity = (0.85 + beat * 1.25) * glow;
			}

			logoMaterial.opacity = glow;
			logoGlowMaterial.opacity = (0.3 + beat * 0.45) * glow;
			logoGroup.position.y = logoBaseY + Math.sin(time * 0.72 + 0.4) * 0.02;
		}

		scene.updateMatrixWorld(true);

		const topQuery = buildLetterTopQuery(letterMesh, box);

		function letterTopAt(x) {
			if (x <= topQuery.xMin || x >= topQuery.xMax) return 0;
			const position = (x - topQuery.xMin) / topQuery.step;
			const i = Math.floor(position);
			const t = position - i;
			const a = topQuery.values[i];
			const b = topQuery.values[Math.min(i + 1, topQuery.samples)];
			return a + (b - a) * t;
		}

		// --- Карусель карточек-модулей -----------------------------------
		const carouselGroup = new THREE.Group();
		carouselGroup.name = 'Консист-ОС — карусель модулей';
		scene.add(carouselGroup);

		const cardGeometry = createCardGeometry(CFG.cardWidth, CFG.cardHeight, CFG.cardDepth, CFG.cardCornerRadius);
		const cardFaceGeometry = new THREE.PlaneGeometry(CFG.cardWidth, CFG.cardHeight);
		const cardRoundedFaceGeometry = createCardFaceGeometry(CFG.cardWidth, CFG.cardHeight, CFG.cardCornerRadius);
		const cardBodyMaterial = new THREE.MeshPhysicalMaterial({
			color: 0xb7e2ff,
			roughness: 0.1,
			metalness: 0.2,
			clearcoat: 1,
			clearcoatRoughness: 0.08,
			envMapIntensity: 1.2,
			emissive: 0x18456f,
			emissiveIntensity: 0.1,
		});
		const cardEntries = [];

		function addCard(faceMaterial, faceGeometry, edgeMaterial, slot, backMaterial, isClip) {
			const card = new THREE.Group();
			const body = new THREE.Mesh(cardGeometry, [cardBodyMaterial, edgeMaterial]);
			body.castShadow = false;
			body.receiveShadow = false;
			card.add(body);

			const frontFace = new THREE.Mesh(faceGeometry, faceMaterial);
			frontFace.position.z = CFG.cardDepth / 2 + 0.004;
			card.add(frontFace);

			const backFace = new THREE.Mesh(faceGeometry, backMaterial || faceMaterial);
			backFace.position.z = -(CFG.cardDepth / 2 + 0.004);
			backFace.rotation.y = Math.PI;
			card.add(backFace);

			const angle = (slot / totalCards) * TAU;
			card.position.set(Math.sin(angle) * CFG.cardRadius, CFG.cardY, Math.cos(angle) * CFG.cardRadius);
			// Лицевая сторона карточки смотрит в центр сцены.
			card.rotation.y = angle + Math.PI;
			carouselGroup.add(card);

			const entry = {
				object: card,
				baseY: CFG.cardY,
				phase: slot * 1.37,
				localAngle: angle,
				isClip: !!isClip,
				faceMaterial: faceMaterial,
				backFaceMaterial: backMaterial || faceMaterial,
				edgeMaterial: edgeMaterial,
				finalPosition: card.position.clone(),
				finalQuaternion: card.quaternion.clone(),
				baseEdgeIntensity:
					edgeMaterial && Number.isFinite(edgeMaterial.emissiveIntensity) ? edgeMaterial.emissiveIntensity : 0,
				flipActive: false,
				flipStart: 0,
				flipFromAngle: 0,
				flipToAngle: Math.PI,
				flipAngle: 0,
				clipFlipped: false,
			};
			card.userData.cardEntry = entry;
			cardEntries.push(entry);
		}

		// Клиповая карточка повторяется через одну с карточками модулей:
		// модуль, клип, модуль, клип, …
		const totalCards = CFG.cardTitles.length * 2;
		const clipVideo = window.SnowClip && window.SnowClip.video;
		let clipFaceMaterial = null;
		let clipEdgeMaterial = null;

		if (clipVideo) {
			const clipTexture = new THREE.VideoTexture(clipVideo);
			clipTexture.encoding = THREE.sRGBEncoding;
			clipTexture.minFilter = THREE.LinearFilter;
			clipTexture.magFilter = THREE.LinearFilter;
			clipTexture.generateMipmaps = false;

			function fitClipToCard() {
				const cardAspect = CFG.cardWidth / CFG.cardHeight;
				const videoAspect = (clipVideo.videoWidth || 16) / (clipVideo.videoHeight || 9);
				if (videoAspect < cardAspect) {
					const visible = videoAspect / cardAspect;
					clipTexture.repeat.set(1, visible);
					clipTexture.offset.set(0, (1 - visible) / 2);
				} else {
					const visible = cardAspect / videoAspect;
					clipTexture.repeat.set(visible, 1);
					clipTexture.offset.set((1 - visible) / 2, 0);
				}
			}

			fitClipToCard();
			clipVideo.addEventListener('loadedmetadata', fitClipToCard);

			clipFaceMaterial = new THREE.MeshBasicMaterial({
				map: clipTexture,
				toneMapped: false,
				fog: true,
			});
			clipEdgeMaterial = new THREE.MeshStandardMaterial({
				color: 0xb8e3ff,
				emissive: 0x4aa8e8,
				emissiveIntensity: 0.55,
				roughness: 0.18,
				metalness: 0.28,
				envMapIntensity: 1.1,
			});
		} else {
			// Страховка на случай, если клип не успел загрузиться.
			const canvas = document.createElement('canvas');
			canvas.width = 1024;
			canvas.height = 512;
			const ctx = canvas.getContext('2d');
			const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
			gradient.addColorStop(0, '#071526');
			gradient.addColorStop(0.5, '#153d65');
			gradient.addColorStop(1, '#071526');
			ctx.fillStyle = gradient;
			ctx.fillRect(0, 0, canvas.width, canvas.height);
			ctx.fillStyle = 'rgba(232, 244, 255, 0.9)';
			ctx.font = '700 92px Arial, sans-serif';
			ctx.textAlign = 'center';
			ctx.textBaseline = 'middle';
			ctx.fillText('КЛИП', canvas.width / 2, canvas.height / 2);
			const fallbackTexture = new THREE.CanvasTexture(canvas);
			fallbackTexture.encoding = THREE.sRGBEncoding;
			clipFaceMaterial = new THREE.MeshBasicMaterial({
				map: fallbackTexture,
				toneMapped: false,
				fog: true,
			});
			clipEdgeMaterial = new THREE.MeshStandardMaterial({
				color: 0xb8e3ff,
				emissive: 0x4aa8e8,
				emissiveIntensity: 0.55,
				roughness: 0.18,
				metalness: 0.28,
				envMapIntensity: 1.1,
			});
		}

		// Оборотная сторона модульных карточек — общее поздравление.
		const cardBackTexture = makeCardBackTexture();
		cardBackTexture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
		const cardBackMaterial = new THREE.MeshBasicMaterial({
			map: cardBackTexture,
			alphaTest: 0.5,
			toneMapped: false,
			fog: true,
		});

		// Оборот видеокарточки: тот же клип продолжает играть, но через
		// сепию. Кадр переносим в отдельный canvas, потому что CSS-фильтр
		// к WebGL-текстуре напрямую не применить.
		const clipBackCanvas = document.createElement('canvas');
		clipBackCanvas.width = 768;
		clipBackCanvas.height = 384;
		const clipBackCtx = clipBackCanvas.getContext('2d');
		clipBackCtx.fillStyle = '#1a0f06';
		clipBackCtx.fillRect(0, 0, clipBackCanvas.width, clipBackCanvas.height);
		const clipBackTexture = new THREE.CanvasTexture(clipBackCanvas);
		clipBackTexture.encoding = THREE.sRGBEncoding;
		clipBackTexture.minFilter = THREE.LinearFilter;
		clipBackTexture.magFilter = THREE.LinearFilter;
		clipBackTexture.generateMipmaps = false;
		const clipBackBaseMaterial = new THREE.MeshBasicMaterial({
			map: clipBackTexture,
			toneMapped: false,
			fog: true,
		});
		let clipBackLastDraw = -Infinity;
		let clipBackLastVideoTime = -1;

		function updateClipBackFrame(nowMs) {
			if (!clipVideo || clipVideo.readyState < 2 || !clipVideo.videoWidth || !clipVideo.videoHeight) return;
			if (clipVideo.paused && clipVideo.currentTime === clipBackLastVideoTime) return;
			if (nowMs - clipBackLastDraw < 30) return;

			// Видео шире карточки (16:9 против 2:1), поэтому обрезаем его
			// по центру так же, как лицевая VideoTexture.
			const width = clipBackCanvas.width;
			const height = clipBackCanvas.height;
			const cardAspect = width / height;
			const videoAspect = clipVideo.videoWidth / clipVideo.videoHeight;
			let sx = 0;
			let sy = 0;
			let sw = clipVideo.videoWidth;
			let sh = clipVideo.videoHeight;
			if (videoAspect < cardAspect) {
				sh = clipVideo.videoHeight * (videoAspect / cardAspect);
				sy = (clipVideo.videoHeight - sh) / 2;
			} else {
				sw = clipVideo.videoWidth * (cardAspect / videoAspect);
				sx = (clipVideo.videoWidth - sw) / 2;
			}

			clipBackCtx.save();
			clipBackCtx.filter = 'sepia(1)';
			clipBackCtx.imageSmoothingEnabled = true;
			clipBackCtx.imageSmoothingQuality = 'high';
			clipBackCtx.drawImage(clipVideo, sx, sy, sw, sh, 0, 0, width, height);
			clipBackCtx.restore();
			clipBackTexture.needsUpdate = true;
			clipBackLastDraw = nowMs;
			clipBackLastVideoTime = clipVideo.currentTime;
		}

		for (let slot = 0; slot < totalCards; slot++) {
			if (slot % 2 === 1) {
				// У каждой видеокарточки свой экземпляр лицевой и светящейся
				// кромки: так она может проявляться и зажигаться независимо.
				const revealFaceMaterial = clipFaceMaterial.clone();
				revealFaceMaterial.transparent = true;
				revealFaceMaterial.opacity = 0;
				const revealBackMaterial = clipBackBaseMaterial.clone();
				revealBackMaterial.transparent = true;
				revealBackMaterial.opacity = 0;
				const revealEdgeMaterial = clipEdgeMaterial.clone();
				revealEdgeMaterial.emissiveIntensity = 0;
				addCard(
					revealFaceMaterial,
					cardRoundedFaceGeometry,
					revealEdgeMaterial,
					slot,
					revealBackMaterial,
					true
				);
				continue;
			}

			const i = slot / 2;
			const accent = CARD_ACCENTS[i % CARD_ACCENTS.length];
			const iconImage = cardIcons && cardIcons[i] ? cardIcons[i] : null;
			const cardTexture = makeCardTexture(CFG.cardTitles[i], i, accent, iconImage);
			cardTexture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

			const faceMaterial = new THREE.MeshBasicMaterial({
				map: cardTexture,
				alphaTest: 0.5,
				toneMapped: false,
				fog: true,
			});

			const edgeMaterial = new THREE.MeshStandardMaterial({
				color: 0xb8e3ff,
				emissive: new THREE.Color(accent),
				emissiveIntensity: 0.45,
				roughness: 0.18,
				metalness: 0.28,
				envMapIntensity: 1.1,
			});

			addCard(faceMaterial, cardFaceGeometry, edgeMaterial, slot, cardBackMaterial);
		}

		// Карточки в начале сцены скрыты. Модули по очереди вылетают слева,
		// а видеокарточки появляются только после того, как орбита собрана.
		let introModuleCount = 0;
		for (let i = 0; i < cardEntries.length; i++) {
			const entry = cardEntries[i];
			entry.object.visible = false;
			if (entry.isClip) {
				entry.clipRevealDone = false;
				entry.baseEdgeIntensity = clipEdgeMaterial.emissiveIntensity;
			} else {
				entry.moduleOrder = introModuleCount++;
				entry.flight = null;
			}
		}

		// Все видеокарточки проявляются одновременно и догорают ровно
		// к концу трёх секунд.
		intro.clipFadeSeconds = intro.revealSeconds;

		let carouselAngle = CFG.carouselStartAngle;
		carouselGroup.rotation.y = carouselAngle;

		// Все карточки двигаются с одной угловой скоростью, поэтому
		// стартовать они должны тем раньше, чем длиннее их путь: первая
		// уходит дальняя карточка, последняя — ближняя. Так цепочка не
		// обгоняет себя, а после посадки карточки закрывают места по
		// часовой стрелке от точки влёта.
		function cardFlightSweep(startLocalAngle, finalLocalAngle) {
			const sweep = ((startLocalAngle - finalLocalAngle) % TAU + TAU) % TAU;
			// Если место карточки совпадает с точкой влёта, она делает ровно
			// один полный оборот, а не остаётся на месте.
			return sweep < 1e-6 ? TAU : sweep;
		}
		const cardStartLocalAngle =
			CFG.orbitStartAngle - Math.PI / 2 - carouselGroup.rotation.y;
		const cardAngularSpeed = (CFG.intro.cardOrbitGapDegrees * DEG) / CFG.intro.cardStaggerSeconds;
		const moduleEntries = cardEntries.filter(function (entry) {
			return !entry.isClip;
		});
		for (let i = 0; i < moduleEntries.length; i++) {
			const entry = moduleEntries[i];
			// Угол убывает — это движение по часовой стрелке. Карточка не
			// остаётся без полного оборота, даже если её место совпадает с
			// точкой влёта, но длиннее одного круга она не летит.
			entry.launchSweep = cardFlightSweep(cardStartLocalAngle, entry.localAngle);
		}
		moduleEntries.sort(function (a, b) {
			return b.launchSweep - a.launchSweep || a.moduleOrder - b.moduleOrder;
		});
		let lastCardFlightEnd = 0;
		for (let order = 0; order < moduleEntries.length; order++) {
			const entry = moduleEntries[order];
			entry.flightOrder = order;
			entry.flightStart = CFG.intro.cardDelaySeconds + order * CFG.intro.cardStaggerSeconds;
			lastCardFlightEnd = Math.max(
				lastCardFlightEnd,
				entry.flightStart + entry.launchSweep / cardAngularSpeed
			);
		}
		intro.revealStart = lastCardFlightEnd + CFG.intro.cardSettleSeconds;

		// Плавный короткий разгон: плавно набирает скорость и так же мягко
		// возвращается к обычной скорости вращения карусели.
		function carouselBoostAt(time) {
			const cycle = Math.max(0.1, CFG.carouselBoostCycleSeconds);
			const duration = Math.min(cycle, Math.max(0.1, CFG.carouselBoostDurationSeconds));
			const localTime = time - CFG.carouselBoostDelaySeconds;
			if (localTime < 0) return 0;
			const phase = localTime % cycle;
			if (phase >= duration) return 0;
			const wave = Math.sin((phase / duration) * Math.PI);
			return wave * wave;
		}

		// --- Вступление: вылет карточек модулей ------------------------------
		function easeOutBack(value) {
			const t = clamp(value, 0, 1);
			const c1 = 1.70158;
			const c3 = c1 + 1;
			return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
		}

		function launchModuleCard(entry) {
			// Летим строго в плоскости орбиты: слева от камеры, по кольцу
			// вокруг ёлки, плавно сокращая радиус до карточного кольца.
			// По часовой стрелке, если смотреть на сцену спереди: карточка
			// идёт по кольцу не больше одного оборота и садится на место.
			const cameraAzimuth = Math.atan2(camera.position.x, camera.position.z);
			const startLocalAngle = cameraAzimuth - Math.PI / 2 - carouselGroup.rotation.y;
			// Угол убывает — это и есть движение по часовой стрелке.
			const sweep = cardFlightSweep(startLocalAngle, entry.localAngle);

			entry.flight = {
				startAngle: startLocalAngle,
				sweep: sweep,
				startRadius: CFG.intro.cardOrbitStartRadius,
			};
			entry.flightDuration = sweep / cardAngularSpeed;
		}

		function updateModuleCardFlights(elapsed) {
			for (let i = 0; i < cardEntries.length; i++) {
				const entry = cardEntries[i];
				if (entry.isClip) continue;

				if (elapsed <= entry.flightStart) {
					entry.object.visible = false;
					continue;
				}

				if (!entry.flight) launchModuleCard(entry);
				entry.object.visible = true;
				const raw = (elapsed - entry.flightStart) / entry.flightDuration;

				if (raw >= 1) {
					entry.object.position.copy(entry.finalPosition);
					entry.object.quaternion.copy(entry.finalQuaternion);
					entry.object.scale.setScalar(1);
					if (entry.edgeMaterial) {
						entry.edgeMaterial.emissiveIntensity = entry.baseEdgeIntensity;
					}
					continue;
				}

				const t = smoothStep(0, 1, raw);
				const radius = lerp(entry.flight.startRadius, CFG.cardRadius, t);
				// Угол меняется равномерно: все карточки идут с одной
				// угловой скоростью и держат одинаковый зазор в цепочке.
				const angle = entry.flight.startAngle - entry.flight.sweep * raw;
				// Центр карточки всё время остаётся в горизонтальной
				// плоскости орбиты: никаких подъёмов и провалов по высоте.
				entry.object.position.set(
					Math.sin(angle) * radius,
					CFG.cardY,
					Math.cos(angle) * radius
				);

				// Карточка развёрнута по касательной к своему кольцу и всё время
				// смотрит в центр сцены — так же, как на виде сверху. На месте
				// её угол уже совпадает с финальным.
				entry.object.rotation.set(0, angle + Math.PI, 0);

				const approach = 1 - raw;
				entry.object.scale.setScalar(lerp(0.74, 1, easeOutBack(raw)));

				if (entry.edgeMaterial) {
					entry.edgeMaterial.emissiveIntensity = entry.baseEdgeIntensity + approach * 1.15;
				}
			}
		}

		function finishModuleCardFlights() {
			for (let i = 0; i < cardEntries.length; i++) {
				const entry = cardEntries[i];
				if (entry.isClip) continue;
				entry.object.visible = true;
				entry.object.position.copy(entry.finalPosition);
				entry.object.quaternion.copy(entry.finalQuaternion);
				entry.object.scale.setScalar(1);
			}
		}

		// --- Вступление: проявление видеокарточек ----------------------------
		function updateClipCardReveal(entry, revealElapsed) {
			const local = revealElapsed / intro.clipFadeSeconds;
			if (local <= 0) {
				entry.object.visible = false;
				return;
			}

			entry.object.visible = true;
			if (local >= 1) {
				if (!entry.clipRevealDone) {
					entry.clipRevealDone = true;
					entry.object.scale.setScalar(1);
					if (entry.faceMaterial) {
						entry.faceMaterial.opacity = 1;
						entry.faceMaterial.color.setRGB(1, 1, 1);
						entry.faceMaterial.transparent = false;
						entry.faceMaterial.needsUpdate = true;
					}
					if (entry.backFaceMaterial) {
						entry.backFaceMaterial.opacity = 1;
						entry.backFaceMaterial.color.setRGB(1, 1, 1);
						entry.backFaceMaterial.transparent = false;
						entry.backFaceMaterial.needsUpdate = true;
					}
					if (entry.edgeMaterial) {
						entry.edgeMaterial.emissiveIntensity = entry.baseEdgeIntensity;
					}
				}
				return;
			}

			const progress = clamp(local, 0, 1);
			const eased = smootherStep(progress);
			entry.object.scale.setScalar(lerp(0.76, 1, easeOutBack(progress)));
			if (entry.faceMaterial) {
				entry.faceMaterial.opacity = clamp(eased * 1.1, 0, 1);
				const brightness = lerp(0.2, 1, eased);
				entry.faceMaterial.color.setRGB(brightness, brightness, brightness);
			}
			if (entry.backFaceMaterial) {
				entry.backFaceMaterial.opacity = clamp(eased * 1.1, 0, 1);
				const brightness = lerp(0.2, 1, eased);
				entry.backFaceMaterial.color.setRGB(brightness, brightness, brightness);
			}
			if (entry.edgeMaterial) {
				entry.edgeMaterial.emissiveIntensity =
					entry.baseEdgeIntensity * (0.2 + 0.8 * eased) + Math.sin(progress * Math.PI) * 0.65;
			}
		}

		// --- Переворот карточек, как в Memory --------------------------------
		// Модульная карточка показывает на обороте поздравление и через две
		// секунды возвращается. Видеокарточка переворачивается по клику в обе
		// стороны: на обороте клип продолжает играть через сепию.
		const cardFlipAxis = new THREE.Vector3(0, 1, 0);
		const cardFlipQuaternion = new THREE.Quaternion();

		function triggerCardFlip(entry) {
			if (!entry || !intro.revealed || entry.flipActive) return;
			const flipped = entry.isClip && entry.clipFlipped;
			entry.flipActive = true;
			entry.flipStart = simulationTime;
			entry.flipFromAngle = flipped ? Math.PI : 0;
			entry.flipToAngle = flipped ? 0 : Math.PI;
		}

		function updateCardFlip(entry) {
			if (!entry.flipActive) return;

			const flipSeconds = Math.max(0.05, CFG.cardFlipSeconds);
			const holdSeconds = Math.max(0, CFG.cardFlipHoldSeconds);
			const elapsed = Math.max(0, simulationTime - entry.flipStart);
			let angle = 0;

			if (elapsed < flipSeconds) {
				const progress = smoothStep(0, 1, elapsed / flipSeconds);
				angle = entry.flipFromAngle + (entry.flipToAngle - entry.flipFromAngle) * progress;
			} else if (entry.isClip) {
				angle = entry.flipToAngle;
				entry.clipFlipped = entry.flipToAngle === Math.PI;
				entry.flipActive = false;
			} else if (elapsed < flipSeconds + holdSeconds) {
				angle = Math.PI;
			} else if (elapsed < flipSeconds * 2 + holdSeconds) {
				const back = (elapsed - flipSeconds - holdSeconds) / flipSeconds;
				angle = Math.PI * (1 - smoothStep(0, 1, back));
			} else {
				entry.flipActive = false;
				entry.flipAngle = 0;
				entry.object.quaternion.copy(entry.finalQuaternion);
				return;
			}

			entry.flipAngle = angle;
			cardFlipQuaternion.setFromAxisAngle(cardFlipAxis, angle);
			entry.object.quaternion.copy(entry.finalQuaternion).multiply(cardFlipQuaternion);
		}

		// --- Остров ---------------------------------------------------------
		const R = CFG.islandRadius;

		// Диско-танцпол и подиум: гладкая тёмная поверхность с процедурной
		// светящейся шахматной плиткой. Цвет, бегущие волны и вспышки считаются
		// в шейдере, поэтому не нужно обновлять сотни отдельных мешей каждый кадр.
		const discoTileUniforms = {
			time: { value: 0 },
			beat: { value: 0 },
			gain: { value: 0 },
		};

		function createDiscoTileMaterial(options) {
			const material = new THREE.MeshPhysicalMaterial({
				color: 0x02040a,
				roughness: 0.2,
				metalness: 0.72,
				clearcoat: 1.0,
				clearcoatRoughness: 0.14,
				envMapIntensity: 0.75,
			});

			material.onBeforeCompile = shader => {
				shader.uniforms.uDiscoTime = discoTileUniforms.time;
				shader.uniforms.uDiscoBeat = discoTileUniforms.beat;
				shader.uniforms.uDiscoGain = discoTileUniforms.gain;
				shader.uniforms.uDiscoRadius = { value: options.radius };
				shader.uniforms.uDiscoCell = { value: options.cellSize };
				shader.uniforms.uDiscoInset = { value: options.inset };

				shader.vertexShader = shader.vertexShader
					.replace('#include <common>', '#include <common>\nvarying vec3 vDiscoPosition;')
					.replace('#include <begin_vertex>', '#include <begin_vertex>\nvDiscoPosition = position;');

				shader.fragmentShader = shader.fragmentShader
					.replace(
						'#include <common>',
						`#include <common>
          varying vec3 vDiscoPosition;
          uniform float uDiscoTime;
          uniform float uDiscoBeat;
          uniform float uDiscoGain;
          uniform float uDiscoRadius;
          uniform float uDiscoCell;
          uniform float uDiscoInset;

          float discoHash(vec2 p) {
            p = fract(p * vec2(123.34, 456.21));
            p += dot(p, p + 45.32);
            return fract(p.x * p.y);
          }

          vec3 discoHsv(float h, float s, float v) {
            vec3 k = mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0);
            vec3 rgb = clamp(abs(k - 3.0) - 1.0, 0.0, 1.0);
            return v * mix(vec3(1.0), rgb, s);
          }`
					)
					.replace(
						'#include <emissivemap_fragment>',
						`#include <emissivemap_fragment>
          {
            vec2 floorPos = vDiscoPosition.xz;
            vec2 grid = floorPos / uDiscoCell + 0.5;
            vec2 cell = floor(grid);
            vec2 cellUv = fract(grid);
            float edge = max(abs(cellUv.x - 0.5), abs(cellUv.y - 0.5));
            float tileMask = 1.0 - smoothstep(0.398, 0.428, edge);
            float tileFace = 1.0 - smoothstep(0.18, 0.428, edge);
            float radius = length(floorPos);
            float inside = 1.0 - smoothstep(
              uDiscoRadius - uDiscoInset,
              uDiscoRadius - uDiscoInset + 0.11,
              radius
            );

            float h1 = discoHash(cell + vec2(3.1, 7.7));
            float h2 = discoHash(cell * 1.73 - vec2(11.7, 5.3));
            float h3 = discoHash(cell + vec2(29.3, 13.9));
            float checker = mod(cell.x + cell.y, 2.0);

            float waveA = 0.5 + 0.5 * sin(
              (floorPos.x + floorPos.y * 0.72) * 1.1 -
              uDiscoTime * 2.6 + h1 * 0.6
            );
            float waveB = 0.5 + 0.5 * sin(
              (floorPos.x * 0.58 - floorPos.y) * 1.55 +
              uDiscoTime * 2.0 + h2 * 6.2831853
            );
            float wave = pow(waveA, 3.0) * 0.75 + pow(waveB, 5.0) * 0.55;
            float twinkle = pow(
              max(sin(uDiscoTime * (1.4 + h2 * 2.0) + h1 * 6.2831853), 0.0),
              8.0
            );

            float beat = clamp(uDiscoBeat, 0.0, 1.5);
            float hue = fract(
              0.60 + cell.x * 0.052 + cell.y * 0.083 + h1 * 0.12 -
              uDiscoTime * 0.115 +
              sin(radius * 1.15 - uDiscoTime * 3.1) * 0.045 +
              beat * 0.075
            );
            vec3 saturated = pow(discoHsv(hue, 0.88, 1.0), vec3(2.2));
            vec3 pale = pow(discoHsv(hue, 0.24, 1.0), vec3(2.2));
            vec3 tileColor = mix(saturated, pale, step(0.82, h3));

            float glow = checker * (
              0.36 + wave * 1.10 + twinkle * 1.25 +
              beat * (0.42 + wave * 0.34)
            );
            float face = 0.58 + 0.42 * tileFace;
            vec3 emission =
              tileColor * (glow + (1.0 - checker) * beat * 0.035) * face;
            emission += vec3(0.95, 0.98, 1.0) *
              smoothstep(0.37, 0.405, edge) *
              (1.0 - smoothstep(0.408, 0.428, edge)) *
              (0.12 + checker * 0.18 + beat * 0.22) * face;

            totalEmissiveRadiance += emission * tileMask * inside * uDiscoGain;
          }`
					);
			};
			material.customProgramCacheKey = () => 'disco-floor-v3';
			return material;
		}

		const discoFloorGeometry = new THREE.CircleGeometry(R - 0.005, 180);
		discoFloorGeometry.rotateX(-Math.PI / 2);
		const discoFloor = new THREE.Mesh(
			discoFloorGeometry,
			createDiscoTileMaterial({
				radius: R,
				cellSize: CFG.discoFloorCellSize,
				inset: CFG.discoFloorInset,
			})
		);
		discoFloor.name = 'Диско-танцпол — светящаяся плитка';
		discoFloor.position.y = 0.002;
		discoFloor.receiveShadow = true;
		discoFloor.castShadow = false;
		discoFloor.renderOrder = 1;
		scene.add(discoFloor);

		// Приподнятый подиум под центральной надписью. Верх — такой же
		// светящийся диско-пол, закруглённый борт — тёмный глянцевый металл
		// с тонким холодным ободком по кромке.
		const podiumTopGeometry = new THREE.CircleGeometry(CFG.podiumRadius - 0.005, 160);
		podiumTopGeometry.rotateX(-Math.PI / 2);
		const podiumTop = new THREE.Mesh(
			podiumTopGeometry,
			createDiscoTileMaterial({
				radius: CFG.podiumRadius,
				cellSize: CFG.podiumCellSize,
				inset: CFG.podiumInset,
			})
		);
		podiumTop.name = 'Диско-подиум — светящаяся плитка';
		podiumTop.position.y = CFG.podiumHeight + 0.002;
		podiumTop.receiveShadow = true;
		podiumTop.castShadow = false;
		podiumTop.renderOrder = 1;
		scene.add(podiumTop);

		const podiumSideMaterial = new THREE.MeshPhysicalMaterial({
			color: 0x071426,
			roughness: 0.2,
			metalness: 0.72,
			clearcoat: 0.9,
			clearcoatRoughness: 0.14,
			envMapIntensity: 0.9,
			emissive: 0x06162b,
			emissiveIntensity: 0.35,
		});
		const podiumSideGeometry = new THREE.CylinderGeometry(
			CFG.podiumRadius - 0.01,
			CFG.podiumRadius + 0.035,
			CFG.podiumHeight,
			160,
			1,
			true
		);
		const podiumSide = new THREE.Mesh(podiumSideGeometry, podiumSideMaterial);
		podiumSide.name = 'Борт диско-подиума';
		podiumSide.position.y = CFG.podiumHeight / 2;
		podiumSide.castShadow = true;
		podiumSide.receiveShadow = true;
		scene.add(podiumSide);

		const podiumRimMaterial = new THREE.MeshPhysicalMaterial({
			color: 0x93b3d2,
			metalness: 1.0,
			roughness: 0.18,
			clearcoat: 1.0,
			clearcoatRoughness: 0.12,
			emissive: 0x15385c,
			emissiveIntensity: 0.55,
			envMapIntensity: 1.25,
		});
		const podiumRim = new THREE.Mesh(
			new THREE.TorusGeometry(CFG.podiumRadius - 0.015, 0.045, 12, 160),
			podiumRimMaterial
		);
		podiumRim.name = 'Ободок диско-подиума';
		podiumRim.rotation.x = Math.PI / 2;
		podiumRim.position.y = CFG.podiumHeight + 0.006;
		podiumRim.castShadow = false;
		podiumRim.receiveShadow = false;
		scene.add(podiumRim);

		function updateDiscoFloor(pulse, time) {
			discoTileUniforms.time.value = time;
			discoTileUniforms.beat.value = clamp(pulse, 0, 1.2);
			discoTileUniforms.gain.value = introFx.disco;
			const beat = clamp(pulse, 0, 1.2);
			const hue = (0.58 + time * 0.125) % 1;

			// Борт и ободок подиума меняют цвет вместе с плиткой: подложка
			// остаётся тёмной, а вспышка на каждый бит делает переливы заметнее.
			podiumSideMaterial.emissive.setHSL(hue, 0.72, 0.18 + beat * 0.05);
			podiumSideMaterial.emissiveIntensity = (0.28 + beat * 0.75) * introFx.disco;
			podiumRimMaterial.emissive.setHSL(hue, 0.82, 0.30 + beat * 0.07);
			podiumRimMaterial.emissiveIntensity = (0.35 + beat * 1.1) * introFx.disco;
		}

		// Толщина острова.
		const islandSideGeometry = new THREE.CylinderGeometry(R, R * 0.84, 0.95, 128, 1, false);
		const islandSide = new THREE.Mesh(islandSideGeometry, islandSideMaterial);
		islandSide.position.y = -0.495;
		islandSide.castShadow = false;
		islandSide.receiveShadow = false;
		scene.add(islandSide);

		// Сияние позади букв (всегда на противоположной от камеры стороне).
		const haloTexture = makeGlowTexture();
		const haloMaterial = new THREE.SpriteMaterial({
			map: haloTexture,
			color: 0x4e86ff,
			transparent: true,
			opacity: 0.26,
			blending: THREE.AdditiveBlending,
			depthWrite: false,
			depthTest: true,
			fog: false,
		});
		const halo = new THREE.Sprite(haloMaterial);
		halo.scale.set(13, 7, 1);
		halo.position.set(0, 2.45, -5.2);
		scene.add(halo);

		// --- Снегопад ------------------------------------------------------
		const particlePositions = new Float32Array(CFG.maxFlakes * 3);
		const particles = new Array(CFG.maxFlakes);
		for (let i = 0; i < CFG.maxFlakes; i++) {
			particles[i] = {
				x: 0,
				y: 0,
				z: 0,
				vx: 0,
				vy: 0,
				vz: 0,
				fallSpeed: 1.2,
			};
		}

		const flakeTexture = makeFlakeTexture();
		flakeTexture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());

		const snowPointsMaterial = new THREE.PointsMaterial({
			color: 0xffffff,
			size: 0.4,
			map: flakeTexture,
			transparent: true,
			opacity: 0.86,
			alphaTest: 0.015,
			depthWrite: false,
			sizeAttenuation: true,
		});

		const snowGeometry = new THREE.BufferGeometry();
		const snowPositionAttribute = new THREE.BufferAttribute(particlePositions, 3);
		snowPositionAttribute.setUsage(THREE.DynamicDrawUsage);
		snowGeometry.setAttribute('position', snowPositionAttribute);
		snowGeometry.setDrawRange(0, 0);

		const snowPoints = new THREE.Points(snowGeometry, snowPointsMaterial);
		snowPoints.frustumCulled = false;
		snowPoints.renderOrder = 4;
		scene.add(snowPoints);

		let activeFlakes = 0;
		let snowPercent = 0;

		function respawn(particle, fillSky) {
			const radius = CFG.spawnRadius * Math.sqrt(Math.random());
			const angle = Math.random() * TAU;
			particle.x = Math.cos(angle) * radius;
			particle.z = Math.sin(angle) * radius;
			particle.y = fillSky ? randRange(CFG.initialYMin, CFG.initialYMax) : randRange(CFG.respawnYMin, CFG.respawnYMax);
			particle.vx = randRange(-0.15, 0.15);
			particle.vz = randRange(-0.15, 0.15);
			particle.fallSpeed = randRange(CFG.fallSpeedMin, CFG.fallSpeedMax);
			particle.vy = fillSky ? -particle.fallSpeed * randRange(0.35, 0.9) : -0.5;
		}

		function setSnowPercent(percent, fillSky, syncInput) {
			const value = clamp(Number(percent) || 0, 0, 100);
			const displayValue = Math.round(value);
			snowPercent = value;
			if (snowOutput) snowOutput.textContent = displayValue + '%';
			if (snowRange) {
				snowRange.style.setProperty('--fill', value.toFixed(2) + '%');
				if (syncInput) snowRange.value = String(displayValue);
			}

			const target = Math.round((CFG.maxFlakes * value) / 100);
			if (target > activeFlakes) {
				for (let i = activeFlakes; i < target; i++) {
					respawn(particles[i], Boolean(fillSky));
				}
			}
			activeFlakes = target;
			snowGeometry.setDrawRange(0, activeFlakes);
		}

		const snowRamp = {
			enabled: true,
			started: false,
			finished: false,
			elapsed: 0,
			startTime: 0,
			from: 0,
			to: CFG.snowRampTarget,
		};

		function updateSnowRamp(sceneActive, now) {
			if (!snowRamp.enabled || snowRamp.finished || !sceneActive) return;
			if (!snowRamp.started) {
				snowRamp.started = true;
				snowRamp.elapsed = 0;
				snowRamp.startTime = now;
				snowRamp.from = snowPercent;
				if (snowRamp.from >= snowRamp.to) {
					snowRamp.finished = true;
					snowRamp.enabled = false;
					return;
				}
			}

			snowRamp.elapsed = Math.min(CFG.snowRampSeconds, (now - snowRamp.startTime) / 1000);
			const progress = clamp(snowRamp.elapsed / CFG.snowRampSeconds, 0, 1);
			const value = lerp(snowRamp.from, snowRamp.to, smoothStep(0, 1, progress));
			setSnowPercent(value, false, true);
			if (snowRamp.elapsed >= CFG.snowRampSeconds) {
				snowRamp.finished = true;
				snowRamp.enabled = false;
			}
		}

		function windX(x, z, time) {
			return 0.16 + 0.28 * Math.sin(time * 0.33 + z * 0.28) + 0.12 * Math.sin(time * 0.87 + x * 0.55);
		}

		function windZ(x, z, time) {
			return 0.09 + 0.22 * Math.cos(time * 0.27 + x * 0.24) + 0.09 * Math.sin(time * 0.63 + z * 0.75);
		}

		function updateFallingParticle(particle, dt, time) {
			const response = 1 - Math.exp(-dt * 1.6);
			particle.vx += (windX(particle.x, particle.z, time) - particle.vx) * response;
			particle.vz += (windZ(particle.x, particle.z, time) - particle.vz) * response;
			particle.vy += (-particle.fallSpeed - particle.vy) * (1 - Math.exp(-dt * 2.2));

			const previousY = particle.y;
			particle.x += particle.vx * dt;
			particle.y += particle.vy * dt;
			particle.z += particle.vz * dt;

			// Улетела за пределы сцены — возвращаем в облако.
			if (
				particle.y < -1.6 ||
				particle.x * particle.x + particle.z * particle.z > CFG.snowBoundaryRadius * CFG.snowBoundaryRadius
			) {
				respawn(particle, false);
				return;
			}

			// Верхняя грань буквы: снежинка исчезает при касании, поэтому
			// снег не задерживается и не накапливается на буквах.
			const top = letterTopAt(particle.x);
			if (top > 0.06 && Math.abs(particle.z) <= letterHalfDepth + 0.02) {
				if (previousY >= top && particle.y <= top) {
					respawn(particle, false);
					return;
				}

				// Снежинка залетела сбоку — возвращаем её в облако, чтобы
				// она не застряла в толще буквы.
				if (particle.y < top) {
					respawn(particle, false);
					return;
				}
			}

			// Снег не накапливается: достигнув подиума или пола, снежинка
			// исчезает и возвращается в облако.
			const radialSquared = particle.x * particle.x + particle.z * particle.z;
			if (radialSquared <= CFG.podiumRadius * CFG.podiumRadius && particle.y <= CFG.podiumHeight + 0.012) {
				respawn(particle, false);
				return;
			}
			if (particle.y <= 0.02) {
				respawn(particle, false);
				return;
			}
		}

		function updateSnowfall(dt, time) {
			for (let i = 0; i < activeFlakes; i++) {
				const particle = particles[i];
				updateFallingParticle(particle, dt, time);
				particlePositions[i * 3] = particle.x;
				particlePositions[i * 3 + 1] = particle.y;
				particlePositions[i * 3 + 2] = particle.z;
			}
			snowPositionAttribute.needsUpdate = true;
		}

		// --- Пасхалки ------------------------------------------------------
		// Часть 1: общие эффекты и «небесные» пасхалки — фейерверк, звёздный
		// дождь, падающая звезда, северное сияние и метеорный поток.
		let snowmanPeekProgress = 0;
		let snowmanWaveTimer = 0;
		let snowmanThrowTimer = 0;
		let snowmanArmRaise = 0;
		let snowmanWavePhase = 0;
		let snowballFlight = null;

		const eggRaycaster = new THREE.Raycaster();
		const eggPointer = new THREE.Vector2();
		const eggTargets = [logo];
		for (let i = 0; i < treeStarTargets.length; i++) {
			eggTargets.push(treeStarTargets[i]);
		}
		for (let i = 0; i < spotFixtures.length; i++) {
			if (spotFixtures[i].hitTarget) eggTargets.push(spotFixtures[i].hitTarget);
		}

		const eggTempVector = new THREE.Vector3();
		const eggTempDirection = new THREE.Vector3();

		function ndcToEggWorld(ndcX, ndcY, distance) {
			eggTempVector.set(ndcX, ndcY, 0.5).unproject(camera);
			eggTempDirection.copy(eggTempVector).sub(camera.position).normalize();
			return camera.position.clone().addScaledVector(eggTempDirection, distance);
		}

		function setEggPointer(clientX, clientY) {
			const rect = canvas.getBoundingClientRect();
			if (rect.width < 1 || rect.height < 1) return false;
			eggPointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
			eggPointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
			return true;
		}

		function isMoonHit(clientX, clientY) {
			const rect = canvas.getBoundingClientRect();
			if (rect.width < 1 || rect.height < 1) return false;
			const moonX = rect.left + rect.width * CFG.moonScreenX;
			const moonY = rect.top + rect.height * CFG.moonScreenY;
			const dx = clientX - moonX;
			const dy = clientY - moonY;
			const hitRadius = Math.max(26, rect.width * 0.05);
			return dx * dx + dy * dy <= hitRadius * hitRadius;
		}

		function eggTargetAt(clientX, clientY) {
			if (!setEggPointer(clientX, clientY)) return null;
			camera.updateMatrixWorld();
			eggRaycaster.setFromCamera(eggPointer, camera);
			// Спрайты (табличка) требуют ссылки на камеру при raycast.
			eggRaycaster.camera = camera;
			const hits = eggRaycaster.intersectObjects(eggTargets, false);
			for (let i = 0; i < hits.length; i++) {
				const target = hits[i].object;
				const kind = target.userData.easterEgg;
				if (kind === 'snowman' && snowmanPeekProgress < 0.28) continue;
				if (kind) return target;
			}
			return null;
		}

		function cardEntryAt(clientX, clientY) {
			if (!intro.revealed || !setEggPointer(clientX, clientY)) return null;
			camera.updateMatrixWorld();
			eggRaycaster.setFromCamera(eggPointer, camera);
			const cardObjects = [];
			for (let i = 0; i < cardEntries.length; i++) {
				if (cardEntries[i].object.visible) cardObjects.push(cardEntries[i].object);
			}
			const hits = eggRaycaster.intersectObjects(cardObjects, true);
			for (let i = 0; i < hits.length; i++) {
				let node = hits[i].object;
				while (node && !node.userData.cardEntry) node = node.parent;
				if (node && node.userData.cardEntry) return node.userData.cardEntry;
			}
			return null;
		}

		function eggHandleHover(clientX, clientY) {
			const target = eggTargetAt(clientX, clientY);
			const card = target ? null : cardEntryAt(clientX, clientY);
			const hot = Boolean(target) || Boolean(card) || isMoonHit(clientX, clientY);
			canvas.classList.toggle('is-hot', hot);
		}

		function eggHandleClick(clientX, clientY) {
			const card = cardEntryAt(clientX, clientY);
			if (card) {
				triggerCardFlip(card);
				return;
			}
			const target = eggTargetAt(clientX, clientY);
			if (target) {
				const kind = target.userData.easterEgg;
				if (kind === 'tree') triggerTreeEgg();
				else if (kind === 'gift') triggerGiftEgg();
				else if (kind === 'snowman') triggerSnowmanEgg();
				else if (kind === 'lighting') triggerLightingEgg();
				else if (kind === 'camera') triggerCameraEgg();
				else if (kind === 'cat') triggerCatEgg();
				return;
			}
			if (isMoonHit(clientX, clientY)) {
				triggerMoonEgg();
			}
		}

		function triggerLightingEgg() {
			discoverEasterEgg('lighting');
			openLightingPlaque();
		}

		function triggerCameraEgg() {
			discoverEasterEgg('camera');
			openSantaDanceVideo();
		}

		function triggerCatEgg() {
			discoverEasterEgg('cat');
			openCatVideo();
		}

		// --- Фейерверк и звёздный дождь -----------------------------------
		const fireworkEvents = [];
		const fireworkMaxParticles = 9000;
		// Каждая искра оставляет пять угасающих следов: получается
		// кометный шлейф, по которому читается форма разрыва.
		const fireworkTrailPerParticle = 5;
		const fireworkTrailWeights = [0.42, 0.26, 0.17, 0.1, 0.05];
		const fireworkPositions = new Float32Array(fireworkMaxParticles * 3);
		const fireworkColors = new Float32Array(fireworkMaxParticles * 3);
		const fireworkTrailPositions = new Float32Array(fireworkMaxParticles * fireworkTrailPerParticle * 3);
		const fireworkTrailColors = new Float32Array(fireworkMaxParticles * fireworkTrailPerParticle * 3);
		const fireworkParticles = [];
		for (let i = 0; i < fireworkMaxParticles; i++) {
			fireworkParticles.push({
				active: false,
				x: 0,
				y: 0,
				z: 0,
				vx: 0,
				vy: 0,
				vz: 0,
				age: 0,
				life: 1,
				phase: 0,
				twinkleSpeed: 4,
				twinkleMin: 0.72,
				twinkleAmp: 0.28,
				intensity: 1,
				r: 1,
				g: 1,
				b: 1,
				r2: 1,
				g2: 1,
				b2: 1,
				drag: 0.9,
				gravity: 1.1,
				trailGap: 0.05,
			});
		}
		let fireworkCursor = 0;

		const fireworkGeometry = new THREE.BufferGeometry();
		const fireworkPositionAttribute = new THREE.BufferAttribute(fireworkPositions, 3);
		fireworkPositionAttribute.setUsage(THREE.DynamicDrawUsage);
		const fireworkColorAttribute = new THREE.BufferAttribute(fireworkColors, 3);
		fireworkColorAttribute.setUsage(THREE.DynamicDrawUsage);
		fireworkGeometry.setAttribute('position', fireworkPositionAttribute);
		fireworkGeometry.setAttribute('color', fireworkColorAttribute);

		const fireworkTexture = makeFireworkTexture();
		fireworkTexture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
		const fireworkEmberTexture = makeFireworkEmberTexture();
		const fireworkMaterial = new THREE.PointsMaterial({
			color: 0xffffff,
			size: 1.28,
			map: fireworkEmberTexture,
			transparent: true,
			opacity: 1,
			alphaTest: 0.01,
			depthWrite: false,
			sizeAttenuation: true,
			vertexColors: true,
			blending: THREE.AdditiveBlending,
			toneMapped: false,
			fog: false,
		});
		const fireworkPoints = new THREE.Points(fireworkGeometry, fireworkMaterial);
		fireworkPoints.name = 'Пасхальный фейерверк над лесом';
		fireworkPoints.frustumCulled = false;
		fireworkPoints.renderOrder = 6;
		scene.add(fireworkPoints);

		// Шлейфы искр. Пять точек на каждую искру идут по её траектории
		// назад и гаснут, поэтому веер разрыва выглядит как объём, а не
		// как россыпь отдельных точек.
		const fireworkTrailGeometry = new THREE.BufferGeometry();
		const fireworkTrailPositionAttribute = new THREE.BufferAttribute(fireworkTrailPositions, 3);
		fireworkTrailPositionAttribute.setUsage(THREE.DynamicDrawUsage);
		const fireworkTrailColorAttribute = new THREE.BufferAttribute(fireworkTrailColors, 3);
		fireworkTrailColorAttribute.setUsage(THREE.DynamicDrawUsage);
		fireworkTrailGeometry.setAttribute('position', fireworkTrailPositionAttribute);
		fireworkTrailGeometry.setAttribute('color', fireworkTrailColorAttribute);
		const fireworkTrailMaterial = new THREE.PointsMaterial({
			color: 0xffffff,
			size: 0.84,
			map: fireworkEmberTexture,
			transparent: true,
			opacity: 1,
			alphaTest: 0.01,
			depthWrite: false,
			sizeAttenuation: true,
			vertexColors: true,
			blending: THREE.AdditiveBlending,
			toneMapped: false,
			fog: false,
		});
		const fireworkTrailPoints = new THREE.Points(fireworkTrailGeometry, fireworkTrailMaterial);
		fireworkTrailPoints.name = 'Шлейфы пасхального фейерверка';
		fireworkTrailPoints.frustumCulled = false;
		fireworkTrailPoints.renderOrder = 5;
		scene.add(fireworkTrailPoints);

		// Короткая яркая вспышка в центре каждого залпа.
		const fireworkFlashMax = 40;
		const fireworkFlashPositions = new Float32Array(fireworkFlashMax * 3);
		const fireworkFlashColors = new Float32Array(fireworkFlashMax * 3);
		const fireworkFlashes = [];
		for (let i = 0; i < fireworkFlashMax; i++) {
			fireworkFlashes.push({
				active: false,
				x: 0,
				y: 0,
				z: 0,
				age: 0,
				life: 0.34,
				r: 1,
				g: 1,
				b: 1,
				intensity: 1,
			});
		}
		let fireworkFlashCursor = 0;
		const fireworkFlashGeometry = new THREE.BufferGeometry();
		const fireworkFlashPositionAttribute = new THREE.BufferAttribute(fireworkFlashPositions, 3);
		fireworkFlashPositionAttribute.setUsage(THREE.DynamicDrawUsage);
		const fireworkFlashColorAttribute = new THREE.BufferAttribute(fireworkFlashColors, 3);
		fireworkFlashColorAttribute.setUsage(THREE.DynamicDrawUsage);
		fireworkFlashGeometry.setAttribute('position', fireworkFlashPositionAttribute);
		fireworkFlashGeometry.setAttribute('color', fireworkFlashColorAttribute);
		const fireworkFlashMaterial = new THREE.PointsMaterial({
			color: 0xffffff,
			size: 5.2,
			map: makeGlowTexture(),
			transparent: true,
			opacity: 1,
			alphaTest: 0.01,
			depthWrite: false,
			sizeAttenuation: true,
			vertexColors: true,
			blending: THREE.AdditiveBlending,
			toneMapped: false,
			fog: false,
		});
		const fireworkFlashPoints = new THREE.Points(fireworkFlashGeometry, fireworkFlashMaterial);
		fireworkFlashPoints.name = 'Вспышки пасхального фейерверка';
		fireworkFlashPoints.frustumCulled = false;
		fireworkFlashPoints.renderOrder = 7;
		scene.add(fireworkFlashPoints);

		// Медленно гаснущее световое облако вокруг разрыва — дешёвая
		// замена настоящему bloom: оно подсвечивает дым и соседние искры.
		const fireworkHaloMax = 36;
		const fireworkHaloPositions = new Float32Array(fireworkHaloMax * 3);
		const fireworkHaloColors = new Float32Array(fireworkHaloMax * 3);
		const fireworkHalos = [];
		for (let i = 0; i < fireworkHaloMax; i++) {
			fireworkHalos.push({
				active: false,
				x: 0,
				y: 0,
				z: 0,
				age: 0,
				life: 1.7,
				r: 1,
				g: 1,
				b: 1,
				intensity: 0.55,
			});
		}
		let fireworkHaloCursor = 0;
		const fireworkHaloGeometry = new THREE.BufferGeometry();
		const fireworkHaloPositionAttribute = new THREE.BufferAttribute(fireworkHaloPositions, 3);
		fireworkHaloPositionAttribute.setUsage(THREE.DynamicDrawUsage);
		const fireworkHaloColorAttribute = new THREE.BufferAttribute(fireworkHaloColors, 3);
		fireworkHaloColorAttribute.setUsage(THREE.DynamicDrawUsage);
		fireworkHaloGeometry.setAttribute('position', fireworkHaloPositionAttribute);
		fireworkHaloGeometry.setAttribute('color', fireworkHaloColorAttribute);
		const fireworkHaloMaterial = new THREE.PointsMaterial({
			color: 0xffffff,
			size: 7.2,
			map: makeGlowTexture(),
			transparent: true,
			opacity: 1,
			alphaTest: 0.01,
			depthWrite: false,
			sizeAttenuation: true,
			vertexColors: true,
			blending: THREE.AdditiveBlending,
			toneMapped: false,
			fog: false,
		});
		const fireworkHaloPoints = new THREE.Points(fireworkHaloGeometry, fireworkHaloMaterial);
		fireworkHaloPoints.name = 'Свечение пасхального фейерверка';
		fireworkHaloPoints.frustumCulled = false;
		fireworkHaloPoints.renderOrder = 4;
		scene.add(fireworkHaloPoints);

		// --- Поднимающиеся к точке разрыва «ракеты» -----------------------
		// Залп начинается с вертикальных трассеров: так салют читается
		// как настоящий, а не как вспыхнувшие в пустоте шары.
		const fireworkShellMax = 48;
		const fireworkShellPositions = new Float32Array(fireworkShellMax * 3);
		const fireworkShellColors = new Float32Array(fireworkShellMax * 3);
		const fireworkShells = [];
		for (let i = 0; i < fireworkShellMax; i++) {
			fireworkShells.push({
				active: false,
				x: 0,
				y: 0,
				z: 0,
				startX: 0,
				startY: 0,
				startZ: 0,
				endX: 0,
				endY: 0,
				endZ: 0,
				age: 0,
				life: 1,
				type: 'peony',
				color: [1, 1, 1],
				accent: [1, 1, 1],
				ndcX: 0,
				sparkAccumulator: 0,
				phase: 0,
			});
		}
		const fireworkShellGeometry = new THREE.BufferGeometry();
		const fireworkShellPositionAttribute = new THREE.BufferAttribute(fireworkShellPositions, 3);
		fireworkShellPositionAttribute.setUsage(THREE.DynamicDrawUsage);
		const fireworkShellColorAttribute = new THREE.BufferAttribute(fireworkShellColors, 3);
		fireworkShellColorAttribute.setUsage(THREE.DynamicDrawUsage);
		fireworkShellGeometry.setAttribute('position', fireworkShellPositionAttribute);
		fireworkShellGeometry.setAttribute('color', fireworkShellColorAttribute);
		const fireworkShellMaterial = new THREE.PointsMaterial({
			color: 0xffffff,
			size: 1.7,
			map: fireworkEmberTexture,
			transparent: true,
			opacity: 1,
			alphaTest: 0.01,
			depthWrite: false,
			sizeAttenuation: true,
			vertexColors: true,
			blending: THREE.AdditiveBlending,
			toneMapped: false,
			fog: false,
		});
		const fireworkShellPoints = new THREE.Points(fireworkShellGeometry, fireworkShellMaterial);
		fireworkShellPoints.name = 'Трассеры пасхального фейерверка';
		fireworkShellPoints.frustumCulled = false;
		fireworkShellPoints.renderOrder = 6;
		scene.add(fireworkShellPoints);

		// Свет разрывов освещает лес, снег и стеклянные карточки.
		const fireworkLight = new THREE.PointLight(0xffffff, 0, 190, 1.35);
		fireworkLight.position.set(0, 8, -24);
		scene.add(fireworkLight);
		let fireworkLightLevel = 0;

		const fireworkPalette = [
			[1.0, 0.52, 0.14],
			[0.1, 0.62, 1.0],
			[1.0, 0.14, 0.52],
			[0.16, 1.0, 0.44],
			[0.58, 0.26, 1.0],
			[1.0, 0.78, 0.32],
			[1.0, 0.24, 0.14],
		];
		const fireworkGoldPalette = [
			[1.0, 0.68, 0.24],
			[1.0, 0.82, 0.44],
			[1.0, 0.58, 0.16],
		];
		const fireworkCracklePalette = [
			[1.0, 0.92, 0.68],
			[0.76, 0.9, 1.0],
			[1.0, 0.74, 0.32],
		];
		// Каждой основной палитре соответствует контрастная сердцевина:
		// залп получается двухцветным, как у настоящих пионов с цветным ядром.
		const fireworkColorPairs = [
			{ main: [1.0, 0.58, 0.16], accent: [0.58, 0.9, 1.0] },
			{ main: [0.12, 0.64, 1.0], accent: [1.0, 0.8, 0.34] },
			{ main: [1.0, 0.18, 0.52], accent: [0.55, 0.96, 1.0] },
			{ main: [0.18, 0.98, 0.46], accent: [1.0, 0.5, 0.76] },
			{ main: [0.58, 0.28, 1.0], accent: [1.0, 0.82, 0.38] },
			{ main: [1.0, 0.8, 0.38], accent: [0.5, 0.8, 1.0] },
			{ main: [1.0, 0.26, 0.14], accent: [0.68, 0.96, 1.0] },
		];

		// У каждого типа разрыва свой рисунок: плотный пион, длинная
		// хризантема с перекраской в золото, плакучая ива, плоское кольцо,
		// двухцветный разрыв с контрастной сердцевиной и искристый разрыв.
		const fireworkTypeSettings = {
			peony: {
				count: 190,
				inner: 52,
				speed: [4.7, 5.7],
				drag: 0.86,
				gravity: 1.12,
				life: [1.75, 2.4],
				trailGap: [0.04, 0.058],
				emberChance: 0.09,
				whiteChance: 0.05,
			},
			chrysanthemum: {
				count: 205,
				inner: 42,
				speed: [4.4, 5.35],
				drag: 0.78,
				gravity: 1.36,
				life: [2.15, 2.85],
				trailGap: [0.052, 0.072],
				emberChance: 0.1,
				whiteChance: 0.04,
			},
			willow: {
				count: 188,
				inner: 22,
				speed: [3.0, 4.15],
				drag: 0.57,
				gravity: 2.0,
				life: [2.8, 3.8],
				trailGap: [0.058, 0.085],
				emberChance: 0.18,
				whiteChance: 0.03,
			},
			ring: {
				count: 150,
				inner: 42,
				speed: [4.55, 5.3],
				drag: 0.82,
				gravity: 1.05,
				life: [1.65, 2.2],
				trailGap: [0.046, 0.062],
				emberChance: 0.06,
				whiteChance: 0.04,
			},
			pistil: {
				count: 182,
				inner: 104,
				speed: [4.55, 5.55],
				drag: 0.84,
				gravity: 1.12,
				life: [1.95, 2.55],
				trailGap: [0.042, 0.06],
				emberChance: 0.07,
				whiteChance: 0.04,
			},
			crackle: {
				count: 230,
				inner: 30,
				speed: [4.05, 5.45],
				drag: 1.05,
				gravity: 1.22,
				life: [1.25, 1.95],
				trailGap: [0.033, 0.05],
				emberChance: 0.4,
				whiteChance: 0.3,
				twinkleMin: 0.55,
				twinkleAmp: 0.55,
				twinkleSpeed: [24, 44],
			},
		};

		function pickFireworkColors(type) {
			if (type === 'willow') {
				return {
					main: fireworkGoldPalette[Math.floor(Math.random() * fireworkGoldPalette.length)],
					accent: [1.0, 0.9, 0.64],
				};
			}
			if (type === 'crackle') {
				return {
					main: fireworkCracklePalette[Math.floor(Math.random() * fireworkCracklePalette.length)],
					accent: [1.0, 0.96, 0.84],
				};
			}
			const pair = fireworkColorPairs[Math.floor(Math.random() * fireworkColorPairs.length)];
			return { main: pair.main, accent: pair.accent };
		}

		function fireworkShiftTarget(type, color) {
			if (type === 'willow') return [1.0, 0.42, 0.16];
			if (type === 'chrysanthemum') return [1.0, 0.86, 0.56];
			if (type === 'crackle') return [1.0, 0.86, 0.58];
			return color;
		}

		function spawnFireworkParticle(x, y, z, vx, vy, vz, options) {
			const particle = fireworkParticles[fireworkCursor];
			fireworkCursor = (fireworkCursor + 1) % fireworkMaxParticles;
			particle.active = true;
			particle.x = x;
			particle.y = y;
			particle.z = z;
			particle.vx = vx;
			particle.vy = vy;
			particle.vz = vz;
			particle.age = 0;
			particle.life = options.life;
			particle.phase = options.phase !== undefined ? options.phase : Math.random() * TAU;
			particle.twinkleSpeed = options.twinkleSpeed !== undefined ? options.twinkleSpeed : randRange(9, 18);
			particle.twinkleMin = options.twinkleMin !== undefined ? options.twinkleMin : 0.72;
			particle.twinkleAmp = options.twinkleAmp !== undefined ? options.twinkleAmp : 0.28;
			particle.intensity = options.intensity;
			particle.r = options.r;
			particle.g = options.g;
			particle.b = options.b;
			particle.r2 = options.r2 !== undefined ? options.r2 : options.r;
			particle.g2 = options.g2 !== undefined ? options.g2 : options.g;
			particle.b2 = options.b2 !== undefined ? options.b2 : options.b;
			particle.drag = options.drag;
			particle.gravity = options.gravity;
			particle.trailGap = options.trailGap;
			return particle;
		}

		function spawnFireworkBurst(position, color, type, accent) {
			const flash = fireworkFlashes[fireworkFlashCursor];
			fireworkFlashCursor = (fireworkFlashCursor + 1) % fireworkFlashMax;
			flash.active = true;
			flash.x = position.x;
			flash.y = position.y;
			flash.z = position.z;
			flash.age = 0;
			flash.life = type === 'willow' ? 0.5 : 0.44;
			flash.r = Math.min(1, color[0] * 0.7 + 0.3);
			flash.g = Math.min(1, color[1] * 0.7 + 0.3);
			flash.b = Math.min(1, color[2] * 0.7 + 0.3);
			flash.intensity = 1.6;

			const halo = fireworkHalos[fireworkHaloCursor];
			fireworkHaloCursor = (fireworkHaloCursor + 1) % fireworkHaloMax;
			halo.active = true;
			halo.x = position.x;
			halo.y = position.y;
			halo.z = position.z;
			halo.age = 0;
			halo.life = type === 'willow' ? 1.9 : 1.55;
			halo.r = Math.min(1, color[0] * 0.86 + 0.14);
			halo.g = Math.min(1, color[1] * 0.86 + 0.14);
			halo.b = Math.min(1, color[2] * 0.86 + 0.14);
			halo.intensity = type === 'willow' ? 0.48 : 0.78;

			fireworkLight.position.copy(position);
			fireworkLight.color.setRGB(flash.r, flash.g, flash.b);
			fireworkLightLevel = Math.max(fireworkLightLevel, type === 'willow' ? 18 : 26);

			const settings = fireworkTypeSettings[type] || fireworkTypeSettings.peony;
			const targetColor = fireworkShiftTarget(type, color);
			const accentColor = accent || color;
			const whiteChance = settings.whiteChance !== undefined ? settings.whiteChance : 0.06;
			const twinkleMin = settings.twinkleMin !== undefined ? settings.twinkleMin : 0.7;
			const twinkleAmp = settings.twinkleAmp !== undefined ? settings.twinkleAmp : 0.3;
			const twinkleSpeed = settings.twinkleSpeed || [8, 16];
			// Сердцевина либо контрастного цвета, либо золотая — у ивы и
			// хризантемы она поддерживает тёплое облако разрыва.
			let innerColor;
			if (type === 'willow') {
				innerColor = [1.0, 0.82, 0.48];
			} else if (type === 'chrysanthemum') {
				innerColor = [1.0, 0.88, 0.6];
			} else if (type === 'crackle') {
				innerColor = [1.0, 0.96, 0.82];
			} else {
				innerColor = accentColor;
			}

			if (type !== 'ring') {
				for (let i = 0; i < settings.count; i++) {
					const vertical = Math.random() * 2 - 1;
					const theta = Math.random() * TAU;
					const horizontal = Math.sqrt(Math.max(0, 1 - vertical * vertical));
					const speed = randRange(settings.speed[0], settings.speed[1]) * (0.66 + Math.random() * 0.34);
					const white = Math.random() < whiteChance;
					const ember = Math.random() < settings.emberChance;
					const longLife = ember ? 1.24 : 1;
					const baseR = white ? 1 : color[0];
					const baseG = white ? 1 : color[1];
					const baseB = white ? 1 : color[2];
					spawnFireworkParticle(
						position.x,
						position.y,
						position.z,
						horizontal * Math.cos(theta) * speed,
						vertical * speed + 0.24,
						horizontal * Math.sin(theta) * speed,
						{
							life: randRange(settings.life[0], settings.life[1]) * longLife,
							drag: settings.drag * randRange(0.92, 1.08),
							gravity: settings.gravity * randRange(0.92, 1.08),
							trailGap: randRange(settings.trailGap[0], settings.trailGap[1]) * (ember ? 1.2 : 1),
							intensity: ember ? randRange(0.7, 1.05) : randRange(1.05, 1.5),
							twinkleMin: white ? 0.52 : twinkleMin,
							twinkleAmp: white ? 0.46 : twinkleAmp,
							twinkleSpeed: white ? randRange(16, 30) : randRange(twinkleSpeed[0], twinkleSpeed[1]),
							r: baseR,
							g: baseG,
							b: baseB,
							r2: white ? 1 : targetColor[0],
							g2: white ? 1 : targetColor[1],
							b2: white ? 1 : targetColor[2],
						}
					);
				}
			} else {
				// Кольцо строится в плоскости, слегка наклонённой к камере:
				// так оно остаётся узнаваемым кругом, но получает глубину.
				camera.updateMatrixWorld();
				const right = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0).normalize();
				const up = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1).normalize();
				const view = new THREE.Vector3();
				camera.getWorldDirection(view);
				const tilt = randRange(-0.55, 0.55);
				const tiltedUp = up.clone().multiplyScalar(Math.cos(tilt)).addScaledVector(view, Math.sin(tilt)).normalize();
				const spin = Math.random() * TAU;
				const axisA = right
					.clone()
					.multiplyScalar(Math.cos(spin))
					.addScaledVector(tiltedUp, Math.sin(spin))
					.normalize();
				const axisB = right
					.clone()
					.multiplyScalar(-Math.sin(spin))
					.addScaledVector(tiltedUp, Math.cos(spin))
					.normalize();
				for (let i = 0; i < settings.count; i++) {
					const angle = (i / settings.count) * TAU + randRange(-0.035, 0.035);
					const speed = randRange(settings.speed[0], settings.speed[1]) * randRange(0.93, 1.05);
					const ca = Math.cos(angle) * speed;
					const sa = Math.sin(angle) * speed;
					const white = Math.random() < whiteChance;
					const ember = Math.random() < settings.emberChance;
					spawnFireworkParticle(
						position.x,
						position.y,
						position.z,
						axisA.x * ca + axisB.x * sa + randRange(-0.11, 0.11),
						axisA.y * ca + axisB.y * sa + randRange(-0.11, 0.11),
						axisA.z * ca + axisB.z * sa + randRange(-0.11, 0.11),
						{
							life: randRange(settings.life[0], settings.life[1]) * (ember ? 1.24 : 1),
							drag: settings.drag * randRange(0.94, 1.06),
							gravity: settings.gravity * randRange(0.94, 1.06),
							trailGap: randRange(settings.trailGap[0], settings.trailGap[1]),
							intensity: ember ? randRange(0.72, 1.05) : randRange(1.1, 1.5),
							twinkleMin: white ? 0.52 : twinkleMin,
							twinkleAmp: white ? 0.46 : twinkleAmp,
							twinkleSpeed: white ? randRange(16, 30) : randRange(twinkleSpeed[0], twinkleSpeed[1]),
							r: white ? 1 : color[0],
							g: white ? 1 : color[1],
							b: white ? 1 : color[2],
							r2: white ? 1 : targetColor[0],
							g2: white ? 1 : targetColor[1],
							b2: white ? 1 : targetColor[2],
						}
					);
				}
			}

			// Яркая сердцевина, которая заполняет объём внутри оболочки.
			for (let i = 0; i < settings.inner; i++) {
				const vertical = Math.random() * 2 - 1;
				const theta = Math.random() * TAU;
				const horizontal = Math.sqrt(Math.max(0, 1 - vertical * vertical));
				const speed = randRange(settings.speed[0], settings.speed[1]) * randRange(0.26, 0.54);
				const white = Math.random() < (type === 'crackle' ? 0.32 : 0.16);
				spawnFireworkParticle(
					position.x,
					position.y,
					position.z,
					horizontal * Math.cos(theta) * speed,
					vertical * speed + 0.2,
					horizontal * Math.sin(theta) * speed,
					{
						life: randRange(settings.life[0], settings.life[1]) * 0.82,
						drag: settings.drag,
						gravity: settings.gravity * 0.9,
						trailGap: randRange(settings.trailGap[0], settings.trailGap[1]) * 0.8,
						intensity: white ? randRange(1.2, 1.55) : randRange(0.98, 1.28),
						twinkleMin: 0.6,
						twinkleAmp: 0.4,
						twinkleSpeed: randRange(10, 20),
						r: white ? 1 : innerColor[0],
						g: white ? 1 : innerColor[1],
						b: white ? 1 : innerColor[2],
						r2: white ? 1 : innerColor[0],
						g2: white ? 1 : innerColor[1],
						b2: white ? 1 : innerColor[2],
					}
				);
			}
		}

		// Искры, которые сыплются с поднимающейся ракеты.
		function spawnRocketTrailSpark(x, y, z) {
			spawnFireworkParticle(x, y, z, randRange(-0.3, 0.3), randRange(-0.32, 0.14), randRange(-0.3, 0.3), {
				life: randRange(0.28, 0.56),
				drag: 1.7,
				gravity: 1.7,
				trailGap: 0.03,
				intensity: randRange(0.7, 1.05),
				twinkleMin: 0.6,
				twinkleAmp: 0.4,
				twinkleSpeed: randRange(14, 28),
				r: 1.0,
				g: randRange(0.78, 0.92),
				b: randRange(0.42, 0.62),
				r2: 1.0,
				g2: 0.45,
				b2: 0.16,
			});
		}

		const starRainMaxParticles = 420;
		const starRainPositions = new Float32Array(starRainMaxParticles * 3);
		const starRainColors = new Float32Array(starRainMaxParticles * 3);
		const starRainParticles = [];
		for (let i = 0; i < starRainMaxParticles; i++) {
			starRainParticles.push({
				active: false,
				x: 0,
				y: 0,
				z: 0,
				vx: 0,
				vy: 0,
				vz: 0,
				age: 0,
				life: 1,
				phase: 0,
				twinkleSpeed: 4,
				intensity: 1,
				r: 1,
				g: 1,
				b: 1,
			});
		}
		let starRainCursor = 0;
		let starRainAccumulator = 0;
		let starRainUntil = 0;

		const starRainGeometry = new THREE.BufferGeometry();
		const starRainPositionAttribute = new THREE.BufferAttribute(starRainPositions, 3);
		starRainPositionAttribute.setUsage(THREE.DynamicDrawUsage);
		const starRainColorAttribute = new THREE.BufferAttribute(starRainColors, 3);
		starRainColorAttribute.setUsage(THREE.DynamicDrawUsage);
		starRainGeometry.setAttribute('position', starRainPositionAttribute);
		starRainGeometry.setAttribute('color', starRainColorAttribute);

		const starRainMaterial = new THREE.PointsMaterial({
			color: 0xffffff,
			size: 0.32,
			map: sleighTrailStarTexture,
			transparent: true,
			opacity: 1,
			alphaTest: 0.01,
			depthWrite: false,
			sizeAttenuation: true,
			vertexColors: true,
			blending: THREE.AdditiveBlending,
			toneMapped: false,
			fog: false,
		});
		const starRainPoints = new THREE.Points(starRainGeometry, starRainMaterial);
		starRainPoints.name = 'Пасхальный звёздный дождь';
		starRainPoints.frustumCulled = false;
		starRainPoints.renderOrder = 6;
		scene.add(starRainPoints);

		const starRainPalette = [
			[1.0, 0.92, 0.7],
			[1.0, 0.78, 0.42],
			[0.72, 0.9, 1.0],
			[0.83, 0.76, 1.0],
			[1.0, 0.98, 0.92],
		];

		function spawnStarRainParticle() {
			const particle = starRainParticles[starRainCursor];
			starRainCursor = (starRainCursor + 1) % starRainMaxParticles;
			const start = ndcToEggWorld(randRange(-0.95, 0.95), randRange(0.5, 1.08), randRange(14, 21));
			particle.active = true;
			particle.x = start.x;
			particle.y = start.y;
			particle.z = start.z;
			particle.vx = randRange(-0.3, 0.3);
			particle.vy = randRange(-4.0, -2.3);
			particle.vz = randRange(-0.3, 0.3);
			particle.age = 0;
			particle.life = randRange(2.3, 3.5);
			particle.phase = Math.random() * TAU;
			particle.twinkleSpeed = randRange(3.5, 7.5);
			particle.intensity = randRange(0.72, 1.12);
			const color = starRainPalette[Math.floor(Math.random() * starRainPalette.length)];
			particle.r = color[0];
			particle.g = color[1];
			particle.b = color[2];
		}

		// --- Метеоры: одиночная падающая звезда и метеорный поток ---------
		const meteorMax = 16;
		const meteorTrailPoints = 22;
		const meteorTotalPoints = meteorMax * meteorTrailPoints;
		const meteorPositions = new Float32Array(meteorTotalPoints * 3);
		const meteorColors = new Float32Array(meteorTotalPoints * 3);
		const meteors = [];
		for (let i = 0; i < meteorMax; i++) {
			meteors.push({
				active: false,
				start: new THREE.Vector3(),
				end: new THREE.Vector3(),
				age: 0,
				life: 1,
				trailStep: 0.014,
				intensity: 1,
				r: 1,
				g: 1,
				b: 1,
			});
		}
		let meteorCursor = 0;

		const meteorGeometry = new THREE.BufferGeometry();
		const meteorPositionAttribute = new THREE.BufferAttribute(meteorPositions, 3);
		meteorPositionAttribute.setUsage(THREE.DynamicDrawUsage);
		const meteorColorAttribute = new THREE.BufferAttribute(meteorColors, 3);
		meteorColorAttribute.setUsage(THREE.DynamicDrawUsage);
		meteorGeometry.setAttribute('position', meteorPositionAttribute);
		meteorGeometry.setAttribute('color', meteorColorAttribute);

		const meteorMaterial = new THREE.PointsMaterial({
			color: 0xffffff,
			size: 0.95,
			map: fireworkTexture,
			transparent: true,
			opacity: 1,
			alphaTest: 0.01,
			depthWrite: false,
			depthTest: false,
			sizeAttenuation: true,
			vertexColors: true,
			blending: THREE.AdditiveBlending,
			toneMapped: false,
			fog: false,
		});
		const meteorPoints = new THREE.Points(meteorGeometry, meteorMaterial);
		meteorPoints.name = 'Пасхальные метеоры';
		meteorPoints.frustumCulled = false;
		meteorPoints.renderOrder = 6;
		scene.add(meteorPoints);

		const meteorPalette = [
			[1.0, 0.94, 0.78],
			[0.78, 0.92, 1.0],
			[1.0, 0.82, 0.48],
			[0.84, 0.8, 1.0],
		];

		function spawnMeteorAt(ndcStartX, ndcStartY, deltaX, deltaY, options) {
			const settings = options || {};
			const distance = randRange(28, 36);
			const start = ndcToEggWorld(ndcStartX, ndcStartY, distance);
			const end = ndcToEggWorld(ndcStartX + deltaX, ndcStartY + deltaY, distance);
			const meteor = meteors[meteorCursor];
			meteorCursor = (meteorCursor + 1) % meteorMax;
			meteor.active = true;
			meteor.start.copy(start);
			meteor.end.copy(end);
			meteor.age = 0;
			meteor.life = settings.life || randRange(0.72, 1.06);
			meteor.trailStep = settings.trailStep || randRange(0.011, 0.018);
			meteor.intensity = settings.intensity || randRange(0.82, 1.16);
			const color = settings.color || meteorPalette[Math.floor(Math.random() * meteorPalette.length)];
			meteor.r = color[0];
			meteor.g = color[1];
			meteor.b = color[2];
		}

		function spawnShootingStar() {
			const startX = randRange(-0.86, -0.48);
			const startY = randRange(0.78, 0.96);
			spawnMeteorAt(startX, startY, randRange(0.78, 1.12), -randRange(0.18, 0.34), {
				life: randRange(0.9, 1.1),
				trailStep: 0.01,
				intensity: randRange(1.45, 1.8),
				color: [1.0, 0.9, 0.66],
			});
		}

		function spawnShowerMeteor() {
			spawnMeteorAt(randRange(-1.12, 0.88), randRange(0.4, 1.12), randRange(0.52, 1.05), -randRange(0.2, 0.55));
		}

		// --- Северное сияние -------------------------------------------------
		const AURORA_DISTANCE = 100;
		const auroraUniforms = {
			uTime: { value: 0 },
			uIntensity: { value: 0 },
		};
		const auroraMaterial = new THREE.ShaderMaterial({
			uniforms: auroraUniforms,
			vertexShader: [
				'varying vec2 vUv;',
				'void main() {',
				'  vUv = uv;',
				'  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
				'}',
			].join('\n'),
			fragmentShader: [
				'uniform float uTime;',
				'uniform float uIntensity;',
				'varying vec2 vUv;',
				'',
				'float auroraHash(vec2 p) {',
				'  p = fract(p * vec2(123.34, 456.21));',
				'  p += dot(p, p + 45.32);',
				'  return fract(p.x * p.y);',
				'}',
				'',
				'float auroraNoise(vec2 p) {',
				'  vec2 i = floor(p);',
				'  vec2 f = fract(p);',
				'  f = f * f * (3.0 - 2.0 * f);',
				'  float a = auroraHash(i);',
				'  float b = auroraHash(i + vec2(1.0, 0.0));',
				'  float c = auroraHash(i + vec2(0.0, 1.0));',
				'  float d = auroraHash(i + vec2(1.0, 1.0));',
				'  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);',
				'}',
				'',
				'float auroraFbm(vec2 p) {',
				'  float v = 0.0;',
				'  float a = 0.5;',
				'  for (int i = 0; i < 4; i++) {',
				'    v += a * auroraNoise(p);',
				'    p = p * 2.03 + vec2(13.7, 7.1);',
				'    a *= 0.5;',
				'  }',
				'  return v;',
				'}',
				'',
				'void main() {',
				'  vec2 uv = vUv;',
				'  float curtain = 0.0;',
				'  for (int i = 0; i < 4; i++) {',
				'    float fi = float(i);',
				'    float x = uv.x * 2.6 + fi * 1.73 + 0.12 * sin(uv.y * 3.1 + uTime * 0.21 + fi * 1.4);',
				'    float base = 0.58 + 0.08 * sin(x * 2.15 + uTime * 0.27 + fi * 0.8) + fi * 0.025;',
				'    float height = 0.32 + 0.06 * sin(x * 1.3 - uTime * 0.17 + fi);',
				'    float yRel = (uv.y - base) / height;',
				'    float band = smoothstep(0.0, 0.06, yRel) * (1.0 - smoothstep(0.45, 1.0, yRel));',
				'    float strand = 0.55 + 0.45 * sin(x * 21.0 + uTime * 0.7 + sin(uv.y * 9.0 + uTime * 0.35) * 1.2 + fi * 2.0);',
				'    strand = pow(strand, 2.0);',
				'    float glow = auroraFbm(vec2(x * 4.0 + uTime * 0.16, uv.y * 2.4 + uTime * 0.09));',
				'    float layer = band * (0.1 + strand * 1.1) * (0.25 + glow * 0.65);',
				'    curtain += layer * (1.0 - fi * 0.12);',
				'  }',
				'  float mask = smoothstep(0.28, 0.5, uv.y) * (1.0 - smoothstep(0.94, 1.0, uv.y));',
				'  float strength = clamp(curtain * mask * uIntensity * 0.72, 0.0, 1.3);',
				'  vec3 green = vec3(0.14, 1.0, 0.5);',
				'  vec3 teal = vec3(0.06, 0.72, 0.95);',
				'  vec3 violet = vec3(0.54, 0.3, 0.98);',
				'  vec3 color = mix(green, teal, smoothstep(0.42, 0.8, uv.y) * 0.55);',
				'  color = mix(color, violet, smoothstep(0.82, 0.99, uv.y) * 0.42);',
				'  color += vec3(0.75, 0.95, 1.0) * pow(curtain, 3.0) * 0.1;',
				'  gl_FragColor = vec4(color * strength, 1.0);',
				'}',
			].join('\n'),
			transparent: true,
			depthWrite: false,
			depthTest: true,
			blending: THREE.AdditiveBlending,
			toneMapped: false,
			fog: false,
			side: THREE.DoubleSide,
		});
		const auroraPlane = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), auroraMaterial);
		auroraPlane.name = 'Северное сияние';
		auroraPlane.position.set(0, 0, -AURORA_DISTANCE);
		auroraPlane.frustumCulled = false;
		auroraPlane.renderOrder = 1;
		auroraPlane.visible = false;
		camera.add(auroraPlane);
		scene.add(camera);

		let treeEggClicks = 0;
		let moonClicks = 0;
		let auroraEnabled = false;
		let auroraIntensity = 0;
		let meteorShowerUntil = -1;
		let meteorShowerAccumulator = 0;
		let nextResidualMeteor = 6;

		// Автоматический салют: каждый раз, когда основной клип проходит
		// отметку 03:12 (192 секунды), запускаем пять полных залпов подряд.
		const CLIP_FIREWORK_CUE_SECONDS = 3 * 60 + 12;
		const CLIP_FIREWORK_SALVO_COUNT = 5;
		const CLIP_FIREWORK_SALVO_INTERVAL = 2;
		let clipFireworkLastTime = 0;
		const clipFireworkShow = { shotsLeft: 0, nextShotAt: 0 };

		// Залп: двадцать четыре ракеты стартуют с кольца по краю танцпола и
		// разрываются над сценой пионами, хризантемами, ивами, кольцами,
		// двухцветными разрывами с контрастной сердцевиной и мерцающими
		// искрами. Порядок подобран так, чтобы разрывы не вспыхивали все
		// разом, а волной накрывали небо.
		const treeFireworkNdc = [
			{ x: 0.02, y: 0.71, type: 'peony', delay: 0 },
			{ x: -0.64, y: 0.6, type: 'willow', delay: 0.06 },
			{ x: 0.66, y: 0.59, type: 'willow', delay: 0.12 },
			{ x: -0.88, y: 0.66, type: 'peony', delay: 0.16 },
			{ x: -0.44, y: 0.72, type: 'chrysanthemum', delay: 0.22 },
			{ x: 0.47, y: 0.71, type: 'peony', delay: 0.28 },
			{ x: 0.9, y: 0.64, type: 'willow', delay: 0.32 },
			{ x: -0.2, y: 0.8, type: 'pistil', delay: 0.38 },
			{ x: 0.25, y: 0.79, type: 'crackle', delay: 0.44 },
			{ x: -0.24, y: 0.58, type: 'ring', delay: 0.49 },
			{ x: -0.06, y: 0.65, type: 'chrysanthemum', delay: 0.55 },
			{ x: 0.28, y: 0.56, type: 'peony', delay: 0.61 },
			{ x: -0.78, y: 0.54, type: 'peony', delay: 0.67 },
			{ x: 0.8, y: 0.53, type: 'ring', delay: 0.73 },
			{ x: -0.7, y: 0.7, type: 'chrysanthemum', delay: 0.79 },
			{ x: -0.34, y: 0.58, type: 'crackle', delay: 0.85 },
			{ x: 0.36, y: 0.59, type: 'pistil', delay: 0.91 },
			{ x: 0.72, y: 0.72, type: 'pistil', delay: 0.94 },
			{ x: 0.0, y: 0.83, type: 'chrysanthemum', delay: 1.02 },
			{ x: -0.3, y: 0.82, type: 'crackle', delay: 1.06 },
			{ x: -0.54, y: 0.77, type: 'ring', delay: 1.12 },
			{ x: 0.56, y: 0.79, type: 'peony', delay: 1.2 },
			{ x: 0.4, y: 0.83, type: 'willow', delay: 1.28 },
			{ x: 0.07, y: 0.68, type: 'willow', delay: 1.36 },
		];

		function queueTreeFireworkSalvo(now) {
			const shotCount = treeFireworkNdc.length;
			for (let i = 0; i < treeFireworkNdc.length; i++) {
				if (fireworkEvents.length >= 64) break;
				const shot = treeFireworkNdc[i];
				const distance = randRange(28, 36);
				const burstPosition = ndcToEggWorld(
					shot.x + randRange(-0.035, 0.035),
					shot.y + randRange(-0.03, 0.03),
					distance
				);
				// Заряды стоят по кольцу у края танцпола: трасса поднимается
				// от пола, а разрыв расцветает над сценой.
				const ringAngle = (i / shotCount) * TAU + 0.3 + randRange(-0.05, 0.05);
				const ringRadius = CFG.islandRadius - randRange(0.22, 0.5);
				const startPosition = new THREE.Vector3(
					Math.cos(ringAngle) * ringRadius,
					randRange(0.16, 0.32),
					Math.sin(ringAngle) * ringRadius
				);
				const colors = pickFireworkColors(shot.type);
				fireworkEvents.push({
					at: now + shot.delay + randRange(0, 0.03),
					position: burstPosition,
					start: startPosition,
					color: colors.main,
					accent: colors.accent,
					type: shot.type,
					ndcX: shot.x,
					flightTime: i === 0 ? randRange(0.42, 0.52) : randRange(0.6, 0.8),
				});
			}

			starRainUntil = now + 3;
			starRainAccumulator = Math.max(starRainAccumulator, 0);
			unlockFireworkAudio();
		}

		function updateClipFireworkShow(time) {
			while (clipFireworkShow.shotsLeft > 0 && time >= clipFireworkShow.nextShotAt) {
				queueTreeFireworkSalvo(time);
				clipFireworkShow.shotsLeft--;
				clipFireworkShow.nextShotAt += CLIP_FIREWORK_SALVO_INTERVAL;
			}
		}

		function updateClipFireworkCue(time) {
			const clip = window.SnowClip;
			const video = clip && clip.video;
			if (video) {
				const current = video.currentTime;
				if (Number.isFinite(current)) {
					if (
						!video.paused &&
						clipFireworkLastTime < CLIP_FIREWORK_CUE_SECONDS &&
						current >= CLIP_FIREWORK_CUE_SECONDS &&
						clipFireworkShow.shotsLeft === 0
					) {
						clipFireworkShow.shotsLeft = CLIP_FIREWORK_SALVO_COUNT;
						clipFireworkShow.nextShotAt = time;
					}
					clipFireworkLastTime = current;
				}
			}
			updateClipFireworkShow(time);
		}

		function triggerTreeEgg() {
			treeEggClicks++;
			discoverEasterEgg('fireworks');
			// Каждый второй клик переключает палитру гирлянды.
			if (treeEggClicks % 2 === 0) {
				garlandPaletteIndex = (garlandPaletteIndex + 1) % garlandPalettes.length;
			}
			queueTreeFireworkSalvo(simulationTime);
		}

		function flashMoon() {
			if (!moonFlash) return;
			moonFlash.classList.remove('is-active');
			// Перезапускаем CSS-анимацию даже при очень быстрых кликах.
			void moonFlash.offsetWidth;
			moonFlash.classList.add('is-active');
		}

		function triggerMoonEgg() {
			flashMoon();
			moonClicks++;
			if (moonClicks === 3) {
				spawnShootingStar();
				discoverEasterEgg('shooting-star');
			}
			if (moonClicks >= 5) {
				moonClicks = 0;
				auroraEnabled = true;
				meteorShowerUntil = simulationTime + 12;
				// Несколько метеоров стартуют сразу, остальные подсыпаются потоком.
				meteorShowerAccumulator = 6;
				nextResidualMeteor = 12;
				discoverEasterEgg('aurora');
			}
		}

		// --- Звук салюта ---------------------------------------------------
		// Основа звука — настоящие записи (CC0): далёкие разрывы и свист
		// поднимающихся ракет. Они встроены в vendor/firework-sounds-data.js,
		// декодируются один раз через OfflineAudioContext и звучат только
		// тогда, когда включён сам клип: кнопка звука у плеера остаётся
		// общим выключателем для всей сцены. Если запись недоступна,
		// срабатывает прежний синтезированный запасной вариант.
		let fireworkAudio = null;
		let fireworkAudioFailed = false;
		let fireworkSoundBank = null;

		// В записях 0–5 — файлы fw_01…fw_06. Для разных типов разрывов
		// подбираем разные характеры: длинные хвосты для ивы и хризантемы,
		// короткие и звонкие — для кольца и искристого разрыва.
		const fireworkBurstSoundChoices = {
			peony: [0, 2, 4, 5],
			chrysanthemum: [3, 5, 0],
			willow: [3, 4, 5],
			ring: [1, 2, 0],
			pistil: [0, 3, 5],
			crackle: [1, 2, 4],
		};
		const fireworkBurstSoundGains = {
			peony: 0.46,
			chrysanthemum: 0.4,
			willow: 0.36,
			ring: 0.44,
			pistil: 0.46,
			crackle: 0.38,
		};

		function decodeBase64Audio(base64) {
			const binary = atob(base64);
			const bytes = new Uint8Array(binary.length);
			for (let i = 0; i < binary.length; i++) {
				bytes[i] = binary.charCodeAt(i);
			}
			return bytes.buffer;
		}

		function decodeFireworkSoundBank() {
			const source = window.FIREWORK_SOUND_DATA;
			const OfflineCtor = window.OfflineAudioContext || window.webkitOfflineAudioContext;
			if (!source || typeof atob !== 'function' || !OfflineCtor) {
				return Promise.resolve(null);
			}
			let decoder;
			try {
				decoder = new OfflineCtor(1, 1, 44100);
			} catch (error) {
				return Promise.resolve(null);
			}
			function decodeOne(base64) {
				return new Promise(function (resolve) {
					let bytes;
					try {
						bytes = decodeBase64Audio(base64);
					} catch (error) {
						resolve(null);
						return;
					}
					try {
						decoder.decodeAudioData(
							bytes,
							function (buffer) {
								resolve(buffer);
							},
							function () {
								resolve(null);
							}
						);
					} catch (error) {
						resolve(null);
					}
				});
			}
			const bursts = (source.bursts || []).map(decodeOne);
			const launches = (source.launches || []).map(decodeOne);
			return Promise.all([Promise.all(bursts), Promise.all(launches)])
				.catch(function () {
					return null;
				})
				.then(function (results) {
					if (!results) return null;
					return {
						bursts: results[0],
						launches: results[1],
					};
				});
		}

		// Декодируем заранее, не дожидаясь первого клика. OfflineAudioContext
		// не требует жеста пользователя, а готовые AudioBuffer можно
		// использовать в обычном AudioContext.
		trackMediaLoad(
			decodeFireworkSoundBank()
				.then(function (bank) {
					if (bank) {
						fireworkSoundBank = bank;
					}
				})
				.catch(function () {
					// Если запись не декодировалась, остаётся синтезированный запасной вариант.
				})
		);

		function fireworkSoundAudible() {
			const clip = window.SnowClip;
			if (!clip || !clip.video) return true;
			return !clip.video.muted && !clip.video.paused;
		}

		// Общий выключатель эффектов сцены — кнопка звука у плеера.
		// В отличие от салюта, короткие звуки подарка и снежка не требуют,
		// чтобы клип именно играл в этот момент: достаточно, чтобы он не был
		// поставлен на mute.
		function sceneSoundAudible() {
			const clip = window.SnowClip;
			if (!clip || !clip.video) return true;
			return !clip.video.muted;
		}

		function resumeFireworkAudio() {
			if (!fireworkAudio) return;
			const ctx = fireworkAudio.ctx;
			if (ctx.state === 'suspended') {
				const resumed = ctx.resume();
				if (resumed && typeof resumed.catch === 'function') {
					resumed.catch(function () {});
				}
			}
		}

		function ensureFireworkAudioContext() {
			if (fireworkAudio) {
				resumeFireworkAudio();
				return true;
			}
			if (fireworkAudioFailed) return false;
			const AudioCtor = window.AudioContext || window.webkitAudioContext;
			if (!AudioCtor) {
				fireworkAudioFailed = true;
				return false;
			}
			try {
				const ctx = new AudioCtor();
				const master = ctx.createGain();
				master.gain.value = 0.5;
				const compressor = ctx.createDynamicsCompressor();
				compressor.threshold.value = -16;
				compressor.knee.value = 18;
				compressor.ratio.value = 5;
				compressor.attack.value = 0.004;
				compressor.release.value = 0.25;
				master.connect(compressor);
				compressor.connect(ctx.destination);
				const noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 2.2), ctx.sampleRate);
				const data = noise.getChannelData(0);
				for (let i = 0; i < data.length; i++) {
					data[i] = Math.random() * 2 - 1;
				}
				fireworkAudio = { ctx: ctx, master: master, noise: noise };
				resumeFireworkAudio();
				return true;
			} catch (error) {
				fireworkAudioFailed = true;
				return false;
			}
		}

		function unlockFireworkAudio() {
			if (fireworkAudio) {
				resumeFireworkAudio();
				return;
			}
			if (fireworkAudioFailed) return;
			if (!fireworkSoundAudible()) return;
			ensureFireworkAudioContext();
		}

		function createFireworkAudioBus(ctx, ndcX) {
			const bus = ctx.createGain();
			bus.gain.value = 1;
			if (ctx.createStereoPanner) {
				const panner = ctx.createStereoPanner();
				panner.pan.value = clamp((ndcX || 0) * 0.85, -0.9, 0.9);
				bus.connect(panner);
				panner.connect(fireworkAudio.master);
			} else {
				bus.connect(fireworkAudio.master);
			}
			return bus;
		}

		function pickRecordedBuffer(buffers, choices) {
			if (!buffers) return null;
			const available = [];
			for (let i = 0; i < choices.length; i++) {
				const buffer = buffers[choices[i]];
				if (buffer) available.push(buffer);
			}
			if (!available.length) return null;
			return available[Math.floor(Math.random() * available.length)];
		}

		function playRecordedFireworkBurst(ndcX, type) {
			if (!fireworkAudio || !fireworkSoundBank) return false;
			const choices = fireworkBurstSoundChoices[type] || [0, 1, 2, 3, 4, 5];
			const buffer = pickRecordedBuffer(fireworkSoundBank.bursts, choices);
			if (!buffer) return false;

			const ctx = fireworkAudio.ctx;
			resumeFireworkAudio();
			const now = ctx.currentTime + 0.008;
			const bus = createFireworkAudioBus(ctx, ndcX);

			const source = ctx.createBufferSource();
			source.buffer = buffer;
			let rate = randRange(0.95, 1.05);
			if (type === 'willow') rate *= 0.95;
			else if (type === 'chrysanthemum') rate *= 0.98;
			else if (type === 'crackle') rate *= 1.03;
			source.playbackRate.setValueAtTime(rate, now);

			// Полевые записи почти не содержат самого низа — слегка поднимаем
			// низкую полку, чтобы разрыв звучал весомее на обычных колонках.
			const lowShelf = ctx.createBiquadFilter();
			lowShelf.type = 'lowshelf';
			lowShelf.frequency.value = 160;
			lowShelf.gain.value = 3.5;

			const gain = ctx.createGain();
			const level = (fireworkBurstSoundGains[type] || 0.44) * randRange(0.9, 1.1);
			const duration = buffer.duration / rate;
			const fadeStart = Math.max(0, duration - 0.07);
			gain.gain.setValueAtTime(level, now);
			gain.gain.setValueAtTime(level, now + fadeStart);
			gain.gain.linearRampToValueAtTime(0.0001, now + duration);
			source.connect(lowShelf);
			lowShelf.connect(gain);
			gain.connect(bus);
			source.start(now);
			source.stop(now + duration + 0.015);

			// Короткий низкочастотный толчок под записью добавляет объём,
			// которого не хватает микрофонам на дальнем плане.
			if (type !== 'crackle') {
				const thump = ctx.createOscillator();
				thump.type = 'sine';
				const typePitch = type === 'willow' ? 0.88 : 1;
				thump.frequency.setValueAtTime(randRange(92, 128) * typePitch, now);
				thump.frequency.exponentialRampToValueAtTime(randRange(34, 46) * typePitch, now + 0.55);
				const thumpGain = ctx.createGain();
				const thumpLevel = (type === 'willow' ? 0.07 : type === 'chrysanthemum' ? 0.09 : 0.12) * randRange(0.9, 1.1);
				thumpGain.gain.setValueAtTime(0.0001, now);
				thumpGain.gain.exponentialRampToValueAtTime(thumpLevel, now + 0.018);
				thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.7);
				thump.connect(thumpGain);
				thumpGain.connect(bus);
				thump.start(now);
				thump.stop(now + 0.78);
			}
			return true;
		}

		function playFireworkLaunchSound(ndcX, flightTime) {
			if (!fireworkAudio || !fireworkSoundAudible()) return;
			if (!fireworkSoundBank) return;
			const available = [];
			for (let i = 0; i < fireworkSoundBank.launches.length; i++) {
				if (fireworkSoundBank.launches[i]) {
					available.push(fireworkSoundBank.launches[i]);
				}
			}
			if (!available.length) return;

			const ctx = fireworkAudio.ctx;
			resumeFireworkAudio();
			const now = ctx.currentTime + 0.008;
			const bus = createFireworkAudioBus(ctx, ndcX);
			const buffer = available[Math.floor(Math.random() * available.length)];
			const source = ctx.createBufferSource();
			source.buffer = buffer;
			const rate = randRange(0.93, 1.07);
			source.playbackRate.setValueAtTime(rate, now);

			const gain = ctx.createGain();
			const level = randRange(0.11, 0.15);
			const naturalDuration = buffer.duration / rate;
			const flight = clamp(flightTime, 0.3, 1.1);
			const stopAt = Math.min(naturalDuration, flight + 0.08);
			gain.gain.setValueAtTime(0.0001, now);
			gain.gain.linearRampToValueAtTime(level, now + 0.03);
			gain.gain.setValueAtTime(level, now + Math.max(0.05, stopAt - 0.1));
			gain.gain.linearRampToValueAtTime(0.0001, now + stopAt);
			source.connect(gain);
			gain.connect(bus);
			source.start(now);
			source.stop(now + stopAt + 0.02);
		}

		function playFireworkBurstSound(ndcX, type) {
			if (!fireworkAudio || !fireworkSoundAudible()) return;
			const ctx = fireworkAudio.ctx;
			resumeFireworkAudio();

			if (playRecordedFireworkBurst(ndcX, type)) return;

			const now = ctx.currentTime + 0.04;
			const bus = createFireworkAudioBus(ctx, ndcX);
			const pitch = (type === 'willow' ? 0.82 : type === 'ring' ? 0.92 : 1) * randRange(0.94, 1.06);
			const softness = type === 'willow' ? 0.85 : 1;

			// Низкий гул: основной «удар» салюта.
			const body = ctx.createBufferSource();
			body.buffer = fireworkAudio.noise;
			const bodyFilter = ctx.createBiquadFilter();
			bodyFilter.type = 'lowpass';
			bodyFilter.Q.value = 0.7;
			bodyFilter.frequency.setValueAtTime(900 * pitch, now);
			bodyFilter.frequency.exponentialRampToValueAtTime(120 * pitch, now + 0.62);
			const bodyGain = ctx.createGain();
			bodyGain.gain.setValueAtTime(0.0001, now);
			bodyGain.gain.exponentialRampToValueAtTime(0.24 * softness, now + 0.015);
			bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.72);
			body.connect(bodyFilter);
			bodyFilter.connect(bodyGain);
			bodyGain.connect(bus);
			body.start(now, Math.random() * 1.2);
			body.stop(now + 0.9);

			// Синусоидальный «бум» в самом низу спектра.
			const thump = ctx.createOscillator();
			thump.type = 'sine';
			thump.frequency.setValueAtTime(118 * pitch, now);
			thump.frequency.exponentialRampToValueAtTime(36 * pitch, now + 0.55);
			const thumpGain = ctx.createGain();
			thumpGain.gain.setValueAtTime(0.0001, now);
			thumpGain.gain.exponentialRampToValueAtTime(0.32 * softness, now + 0.012);
			thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
			thump.connect(thumpGain);
			thumpGain.connect(bus);
			thump.start(now);
			thump.stop(now + 0.9);

			// Короткий треск в момент раскрытия.
			const crack = ctx.createBufferSource();
			crack.buffer = fireworkAudio.noise;
			const crackFilter = ctx.createBiquadFilter();
			crackFilter.type = 'highpass';
			crackFilter.frequency.value = 1700;
			crackFilter.Q.value = 0.6;
			const crackGain = ctx.createGain();
			crackGain.gain.setValueAtTime(0.0001, now);
			crackGain.gain.exponentialRampToValueAtTime(0.07 * softness, now + 0.005);
			crackGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.17);
			crack.connect(crackFilter);
			crackFilter.connect(crackGain);
			crackGain.connect(bus);
			crack.start(now, Math.random() * 1.4);
			crack.stop(now + 0.22);
		}

		function launchFireworkShell(event) {
			for (let i = 0; i < fireworkShellMax; i++) {
				const shell = fireworkShells[i];
				if (shell.active) continue;
				shell.active = true;
				shell.startX = event.start.x;
				shell.startY = event.start.y;
				shell.startZ = event.start.z;
				shell.endX = event.position.x;
				shell.endY = event.position.y;
				shell.endZ = event.position.z;
				shell.x = shell.startX;
				shell.y = shell.startY;
				shell.z = shell.startZ;
				shell.age = 0;
				shell.life = event.flightTime;
				shell.type = event.type;
				shell.color = event.color;
				shell.accent = event.accent;
				shell.ndcX = event.ndcX;
				shell.sparkAccumulator = 0;
				shell.phase = Math.random() * TAU;
				return true;
			}
			return false;
		}

		function updateFireworks(time, dt) {
			for (let i = fireworkEvents.length - 1; i >= 0; i--) {
				const event = fireworkEvents[i];
				if (event.at > time) continue;
				if (!launchFireworkShell(event)) continue;
				playFireworkLaunchSound(event.ndcX, event.flightTime);
				fireworkEvents.splice(i, 1);
			}

			if (time < starRainUntil) {
				starRainAccumulator += dt * 96;
				if (starRainAccumulator > 30) starRainAccumulator = 30;
				while (starRainAccumulator >= 1) {
					starRainAccumulator -= 1;
					spawnStarRainParticle();
				}
			}

			// Ракеты поднимаются с замедлением и оставляют золотую искру.
			for (let s = 0; s < fireworkShellMax; s++) {
				const shell = fireworkShells[s];
				const offset = s * 3;
				if (!shell.active) {
					fireworkShellColors[offset] = 0;
					fireworkShellColors[offset + 1] = 0;
					fireworkShellColors[offset + 2] = 0;
					continue;
				}
				shell.age += dt;
				const progress = Math.min(1, shell.age / shell.life);
				const eased = progress * (2 - progress);
				shell.x =
					shell.startX +
					(shell.endX - shell.startX) * eased +
					Math.sin(progress * Math.PI * 2.2 + shell.phase) * 0.16 * (1 - progress);
				shell.y = shell.startY + (shell.endY - shell.startY) * eased;
				shell.z = shell.startZ + (shell.endZ - shell.startZ) * eased;

				if (progress < 1) {
					shell.sparkAccumulator += dt * 120;
					if (shell.sparkAccumulator > 16) shell.sparkAccumulator = 16;
					while (shell.sparkAccumulator >= 1) {
						shell.sparkAccumulator -= 1;
						spawnRocketTrailSpark(
							shell.x + randRange(-0.14, 0.14),
							shell.y + randRange(-0.14, 0.14),
							shell.z + randRange(-0.14, 0.14)
						);
					}
				}

				const flicker = 0.86 + 0.14 * Math.sin(shell.age * 46 + shell.phase);
				const shellBrightness = 1.5 * flicker;
				fireworkShellPositions[offset] = shell.x;
				fireworkShellPositions[offset + 1] = shell.y;
				fireworkShellPositions[offset + 2] = shell.z;
				fireworkShellColors[offset] = (0.58 + shell.color[0] * 0.42) * shellBrightness;
				fireworkShellColors[offset + 1] = (0.58 + shell.color[1] * 0.42) * shellBrightness;
				fireworkShellColors[offset + 2] = (0.58 + shell.color[2] * 0.42) * shellBrightness;

				if (progress >= 1) {
					shell.active = false;
					fireworkShellColors[offset] = 0;
					fireworkShellColors[offset + 1] = 0;
					fireworkShellColors[offset + 2] = 0;
					spawnFireworkBurst(
						new THREE.Vector3(shell.endX, shell.endY, shell.endZ),
						shell.color,
						shell.type,
						shell.accent
					);
					playFireworkBurstSound(shell.ndcX, shell.type);
				}
			}
			fireworkShellPositionAttribute.needsUpdate = true;
			fireworkShellColorAttribute.needsUpdate = true;

			fireworkLightLevel *= Math.exp(-dt * 4.2);
			if (fireworkLightLevel < 0.01) fireworkLightLevel = 0;
			fireworkLight.intensity = fireworkLightLevel;

			for (let i = 0; i < fireworkMaxParticles; i++) {
				const particle = fireworkParticles[i];
				const offset = i * 3;
				if (!particle.active) continue;
				particle.age += dt;
				if (particle.age >= particle.life) {
					particle.active = false;
					fireworkColors[offset] = 0;
					fireworkColors[offset + 1] = 0;
					fireworkColors[offset + 2] = 0;
					const trailBase = i * fireworkTrailPerParticle * 3;
					for (let k = 0; k < fireworkTrailPerParticle; k++) {
						const trailOffset = trailBase + k * 3;
						fireworkTrailColors[trailOffset] = 0;
						fireworkTrailColors[trailOffset + 1] = 0;
						fireworkTrailColors[trailOffset + 2] = 0;
					}
					continue;
				}
				const localDrag = Math.exp(-particle.drag * dt);
				particle.vx *= localDrag;
				particle.vz *= localDrag;
				particle.vy = particle.vy * localDrag - particle.gravity * dt;
				particle.x += particle.vx * dt;
				particle.y += particle.vy * dt;
				particle.z += particle.vz * dt;
				const progress = particle.age / particle.life;
				const fade = Math.pow(1 - progress, 1.35);
				const twinkle =
					particle.twinkleMin + particle.twinkleAmp * Math.sin(time * particle.twinkleSpeed + particle.phase);
				const brightness = fade * twinkle * particle.intensity;
				const colorShift = smoothStep(0.46, 0.94, progress);
				const colorR = particle.r + (particle.r2 - particle.r) * colorShift;
				const colorG = particle.g + (particle.g2 - particle.g) * colorShift;
				const colorB = particle.b + (particle.b2 - particle.b) * colorShift;
				fireworkPositions[offset] = particle.x;
				fireworkPositions[offset + 1] = particle.y;
				fireworkPositions[offset + 2] = particle.z;
				fireworkColors[offset] = colorR * brightness;
				fireworkColors[offset + 1] = colorG * brightness;
				fireworkColors[offset + 2] = colorB * brightness;

				// Шлейф: пять точек позади искры, с учётом торможения и
				// притяжения. Дальняя точка гаснет сильнее ближней.
				const trailBase = i * fireworkTrailPerParticle * 3;
				for (let k = 0; k < fireworkTrailPerParticle; k++) {
					const back = particle.trailGap * (k + 1);
					const trailOffset = trailBase + k * 3;
					fireworkTrailPositions[trailOffset] = particle.x - particle.vx * back;
					fireworkTrailPositions[trailOffset + 1] =
						particle.y - particle.vy * back - 0.5 * particle.gravity * back * back;
					fireworkTrailPositions[trailOffset + 2] = particle.z - particle.vz * back;
					const tailBrightness = brightness * fireworkTrailWeights[k];
					fireworkTrailColors[trailOffset] = colorR * tailBrightness;
					fireworkTrailColors[trailOffset + 1] = colorG * tailBrightness;
					fireworkTrailColors[trailOffset + 2] = colorB * tailBrightness;
				}
			}
			fireworkPositionAttribute.needsUpdate = true;
			fireworkColorAttribute.needsUpdate = true;
			fireworkTrailPositionAttribute.needsUpdate = true;
			fireworkTrailColorAttribute.needsUpdate = true;

			for (let i = 0; i < fireworkFlashMax; i++) {
				const flash = fireworkFlashes[i];
				const offset = i * 3;
				if (!flash.active) continue;
				flash.age += dt;
				if (flash.age >= flash.life) {
					flash.active = false;
					fireworkFlashColors[offset] = 0;
					fireworkFlashColors[offset + 1] = 0;
					fireworkFlashColors[offset + 2] = 0;
					continue;
				}
				const progress = flash.age / flash.life;
				const brightness = Math.pow(1 - progress, 2.4) * flash.intensity;
				fireworkFlashPositions[offset] = flash.x;
				fireworkFlashPositions[offset + 1] = flash.y;
				fireworkFlashPositions[offset + 2] = flash.z;
				fireworkFlashColors[offset] = flash.r * brightness;
				fireworkFlashColors[offset + 1] = flash.g * brightness;
				fireworkFlashColors[offset + 2] = flash.b * brightness;
			}
			fireworkFlashPositionAttribute.needsUpdate = true;
			fireworkFlashColorAttribute.needsUpdate = true;

			for (let i = 0; i < fireworkHaloMax; i++) {
				const halo = fireworkHalos[i];
				const offset = i * 3;
				if (!halo.active) continue;
				halo.age += dt;
				if (halo.age >= halo.life) {
					halo.active = false;
					fireworkHaloColors[offset] = 0;
					fireworkHaloColors[offset + 1] = 0;
					fireworkHaloColors[offset + 2] = 0;
					continue;
				}
				const progress = halo.age / halo.life;
				const rise = 1 - Math.exp(-progress * 18);
				const brightness = halo.intensity * rise * Math.pow(1 - progress, 1.65);
				fireworkHaloPositions[offset] = halo.x;
				fireworkHaloPositions[offset + 1] = halo.y;
				fireworkHaloPositions[offset + 2] = halo.z;
				fireworkHaloColors[offset] = halo.r * brightness;
				fireworkHaloColors[offset + 1] = halo.g * brightness;
				fireworkHaloColors[offset + 2] = halo.b * brightness;
			}
			fireworkHaloPositionAttribute.needsUpdate = true;
			fireworkHaloColorAttribute.needsUpdate = true;

			for (let i = 0; i < starRainMaxParticles; i++) {
				const particle = starRainParticles[i];
				const offset = i * 3;
				if (!particle.active) continue;
				particle.age += dt;
				if (particle.age >= particle.life) {
					particle.active = false;
					starRainColors[offset] = 0;
					starRainColors[offset + 1] = 0;
					starRainColors[offset + 2] = 0;
					continue;
				}
				particle.x += particle.vx * dt;
				particle.y += particle.vy * dt;
				particle.z += particle.vz * dt;
				const progress = particle.age / particle.life;
				const fadeIn = clamp(progress / 0.08, 0, 1);
				const fadeOut = Math.pow(1 - progress, 1.2);
				const twinkle = 0.66 + 0.34 * Math.sin(time * particle.twinkleSpeed + particle.phase);
				const brightness = fadeIn * fadeOut * twinkle * particle.intensity;
				starRainPositions[offset] = particle.x;
				starRainPositions[offset + 1] = particle.y;
				starRainPositions[offset + 2] = particle.z;
				starRainColors[offset] = particle.r * brightness;
				starRainColors[offset + 1] = particle.g * brightness;
				starRainColors[offset + 2] = particle.b * brightness;
			}
			starRainPositionAttribute.needsUpdate = true;
			starRainColorAttribute.needsUpdate = true;
		}

		function updateMeteors(time, dt) {
			if (auroraEnabled) {
				if (time < meteorShowerUntil) {
					meteorShowerAccumulator += dt * 4.4;
					if (meteorShowerAccumulator > 12) meteorShowerAccumulator = 12;
					while (meteorShowerAccumulator >= 1) {
						meteorShowerAccumulator -= 1;
						spawnShowerMeteor();
					}
				} else {
					nextResidualMeteor -= dt;
					if (nextResidualMeteor <= 0) {
						spawnShowerMeteor();
						nextResidualMeteor = randRange(4.5, 8.0);
					}
				}
			}

			for (let m = 0; m < meteorMax; m++) {
				const meteor = meteors[m];
				const slotOffset = m * meteorTrailPoints * 3;
				if (!meteor.active) {
					for (let k = 0; k < meteorTrailPoints; k++) {
						const offset = slotOffset + k * 3;
						meteorColors[offset] = 0;
						meteorColors[offset + 1] = 0;
						meteorColors[offset + 2] = 0;
					}
					continue;
				}

				meteor.age += dt;
				const progress = meteor.age / meteor.life;
				if (progress >= 1) {
					meteor.active = false;
					for (let k = 0; k < meteorTrailPoints; k++) {
						const offset = slotOffset + k * 3;
						meteorColors[offset] = 0;
						meteorColors[offset + 1] = 0;
						meteorColors[offset + 2] = 0;
					}
					continue;
				}

				const headFade = smoothStep(0, 0.08, progress) * (1 - smoothStep(0.82, 1, progress));
				for (let k = 0; k < meteorTrailPoints; k++) {
					const t = progress - k * meteor.trailStep;
					const offset = slotOffset + k * 3;
					if (t <= 0) {
						meteorColors[offset] = 0;
						meteorColors[offset + 1] = 0;
						meteorColors[offset + 2] = 0;
						continue;
					}
					const x = lerp(meteor.start.x, meteor.end.x, t);
					const y = lerp(meteor.start.y, meteor.end.y, t);
					const z = lerp(meteor.start.z, meteor.end.z, t);
					meteorPositions[offset] = x;
					meteorPositions[offset + 1] = y;
					meteorPositions[offset + 2] = z;
					const trailFade = Math.pow(1 - k / meteorTrailPoints, 1.35);
					const brightness = headFade * trailFade * meteor.intensity * (k === 0 ? 1.25 : 1);
					meteorColors[offset] = meteor.r * brightness;
					meteorColors[offset + 1] = meteor.g * brightness;
					meteorColors[offset + 2] = meteor.b * brightness;
				}
			}
			meteorPositionAttribute.needsUpdate = true;
			meteorColorAttribute.needsUpdate = true;
		}

		function updateAurora(time, dt) {
			const target = auroraEnabled ? 0.95 : 0;
			auroraIntensity += (target - auroraIntensity) * (1 - Math.exp(-dt * (auroraEnabled ? 1.25 : 1.8)));
			auroraUniforms.uTime.value = time;
			auroraUniforms.uIntensity.value = auroraIntensity;
			auroraPlane.visible = auroraIntensity > 0.001;
		}

		function triggerSnowSplat() {
			if (!snowSplat) return;
			snowSplat.classList.remove('is-active');
			void snowSplat.offsetWidth;
			snowSplat.classList.add('is-active');
		}

		// --- Подарок под ёлкой ---------------------------------------------
		const giftGroup = new THREE.Group();
		giftGroup.name = 'Подарок под ёлкой';
		giftGroup.position.set(-3.8, CFG.podiumHeight + 0.004, -2.2);
		giftGroup.rotation.y = CFG.orbitStartAngle;
		scene.add(giftGroup);

		const giftBodyWidth = 0.62;
		const giftBodyHeight = 0.46;
		const giftBodyDepth = 0.62;
		const giftLidHeight = 0.12;

		const giftBodyMaterial = new THREE.MeshStandardMaterial({
			color: 0x590a15,
			roughness: 0.52,
			metalness: 0.08,
			envMapIntensity: 0.5,
			emissive: 0x120103,
			emissiveIntensity: 0.12,
		});
		const giftLidMaterial = new THREE.MeshStandardMaterial({
			color: 0x6a0d1b,
			roughness: 0.45,
			metalness: 0.1,
			envMapIntensity: 0.58,
			emissive: 0x140104,
			emissiveIntensity: 0.14,
		});
		const giftGoldMaterial = new THREE.MeshStandardMaterial({
			color: 0xf0bd58,
			roughness: 0.28,
			metalness: 0.72,
			envMapIntensity: 1.1,
			emissive: 0x4b2c08,
			emissiveIntensity: 0.32,
		});

		const giftBody = new THREE.Mesh(
			new THREE.BoxGeometry(giftBodyWidth, giftBodyHeight, giftBodyDepth),
			giftBodyMaterial
		);
		giftBody.position.y = giftBodyHeight / 2;
		giftBody.castShadow = true;
		giftBody.receiveShadow = true;
		giftGroup.add(giftBody);

		const giftRibbonX = new THREE.Mesh(
			new THREE.BoxGeometry(0.085, giftBodyHeight + 0.008, giftBodyDepth + 0.018),
			giftGoldMaterial
		);
		giftRibbonX.position.y = giftBodyHeight / 2;
		giftRibbonX.castShadow = true;
		giftGroup.add(giftRibbonX);

		const giftRibbonZ = new THREE.Mesh(
			new THREE.BoxGeometry(giftBodyWidth + 0.018, giftBodyHeight + 0.008, 0.085),
			giftGoldMaterial
		);
		giftRibbonZ.position.y = giftBodyHeight / 2;
		giftRibbonZ.castShadow = true;
		giftGroup.add(giftRibbonZ);

		const giftLidPivot = new THREE.Group();
		giftLidPivot.position.set(0, giftBodyHeight, -giftBodyDepth / 2);
		giftGroup.add(giftLidPivot);

		const giftLid = new THREE.Mesh(
			new THREE.BoxGeometry(giftBodyWidth + 0.065, giftLidHeight, giftBodyDepth + 0.065),
			giftLidMaterial
		);
		giftLid.position.set(0, giftLidHeight / 2, giftBodyDepth / 2);
		giftLid.castShadow = true;
		giftLid.receiveShadow = true;
		giftLidPivot.add(giftLid);

		const giftLidRibbonX = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.014, giftBodyDepth + 0.07), giftGoldMaterial);
		giftLidRibbonX.position.set(0, giftLidHeight + 0.007, giftBodyDepth / 2);
		giftLidPivot.add(giftLidRibbonX);

		const giftLidRibbonZ = new THREE.Mesh(new THREE.BoxGeometry(giftBodyWidth + 0.07, 0.014, 0.085), giftGoldMaterial);
		giftLidRibbonZ.position.set(0, giftLidHeight + 0.007, giftBodyDepth / 2);
		giftLidPivot.add(giftLidRibbonZ);

		// Золотой бант на крышке.
		const giftBowMaterial = giftGoldMaterial;
		const giftBowY = giftLidHeight + 0.1;
		const giftBowZ = giftBodyDepth / 2;
		for (let side = -1; side <= 1; side += 2) {
			const loop = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.028, 8, 18), giftBowMaterial);
			loop.position.set(side * 0.105, giftBowY, giftBowZ);
			loop.scale.set(1.0, 0.62, 0.62);
			loop.rotation.z = side * 0.32;
			loop.castShadow = true;
			giftLidPivot.add(loop);
		}
		const giftBowKnot = new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 10), giftBowMaterial);
		giftBowKnot.position.set(0, giftBowY + 0.015, giftBowZ + 0.015);
		giftBowKnot.castShadow = true;
		giftLidPivot.add(giftBowKnot);

		const giftHit = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.95, 0.95), hiddenTreeHitMaterial);
		giftHit.position.y = 0.43;
		giftHit.visible = false;
		giftHit.userData.easterEgg = 'gift';
		giftGroup.add(giftHit);
		eggTargets.push(giftHit);

		const giftCardTexture = makeGiftCardTexture();
		giftCardTexture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
		const giftCardMaterial = new THREE.SpriteMaterial({
			map: giftCardTexture,
			transparent: true,
			depthWrite: false,
			depthTest: false,
			toneMapped: false,
			fog: false,
			opacity: 0,
		});
		const giftCard = new THREE.Sprite(giftCardMaterial);
		giftCard.name = 'Открытка «С Новым 2027 годом!»';
		giftCard.scale.set(3.0, 2.1, 1);
		giftCard.position.set(0, 0.65, 0);
		giftCard.visible = false;
		giftCard.renderOrder = 20;
		giftGroup.add(giftCard);

		const giftGlowMaterial = new THREE.SpriteMaterial({
			map: makeGlowTexture(),
			color: 0xffc65c,
			transparent: true,
			opacity: 0,
			depthWrite: false,
			depthTest: false,
			blending: THREE.AdditiveBlending,
			toneMapped: false,
			fog: false,
		});
		const giftGlow = new THREE.Sprite(giftGlowMaterial);
		giftGlow.scale.set(3.5, 2.8, 1);
		giftGlow.position.set(0, 1.45, -0.04);
		giftGlow.visible = false;
		giftGlow.renderOrder = 19;
		giftGroup.add(giftGlow);

		let giftCardActive = false;
		let giftCardElapsed = 0;
		let giftLidProgress = 0;
		const giftCardFadeStart = 4.65;
		const giftCardDuration = 5.4;

		const giftConfettiMax = 280;
		const giftConfettiPositions = new Float32Array(giftConfettiMax * 3);
		const giftConfettiColors = new Float32Array(giftConfettiMax * 3);
		const giftConfettiParticles = [];
		for (let i = 0; i < giftConfettiMax; i++) {
			giftConfettiParticles.push({
				active: false,
				x: 0,
				y: 0,
				z: 0,
				vx: 0,
				vy: 0,
				vz: 0,
				age: 0,
				life: 1,
				phase: 0,
				twinkleSpeed: 4,
				intensity: 1,
				r: 1,
				g: 1,
				b: 1,
			});
		}
		let giftConfettiCursor = 0;
		const giftConfettiGeometry = new THREE.BufferGeometry();
		const giftConfettiPositionAttribute = new THREE.BufferAttribute(giftConfettiPositions, 3);
		giftConfettiPositionAttribute.setUsage(THREE.DynamicDrawUsage);
		const giftConfettiColorAttribute = new THREE.BufferAttribute(giftConfettiColors, 3);
		giftConfettiColorAttribute.setUsage(THREE.DynamicDrawUsage);
		giftConfettiGeometry.setAttribute('position', giftConfettiPositionAttribute);
		giftConfettiGeometry.setAttribute('color', giftConfettiColorAttribute);

		const giftConfettiTexture = makeConfettiTexture();
		giftConfettiTexture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
		const giftConfettiMaterial = new THREE.PointsMaterial({
			color: 0xffffff,
			size: 0.22,
			map: giftConfettiTexture,
			transparent: true,
			opacity: 1,
			alphaTest: 0.01,
			depthWrite: false,
			depthTest: false,
			sizeAttenuation: true,
			vertexColors: true,
			blending: THREE.AdditiveBlending,
			toneMapped: false,
			fog: false,
		});
		const giftConfettiPoints = new THREE.Points(giftConfettiGeometry, giftConfettiMaterial);
		giftConfettiPoints.name = 'Золотое конфетти из подарка';
		giftConfettiPoints.frustumCulled = false;
		giftConfettiPoints.renderOrder = 21;
		scene.add(giftConfettiPoints);

		const giftConfettiPalette = [
			[1.0, 0.78, 0.3],
			[1.0, 0.9, 0.56],
			[0.96, 0.63, 0.18],
			[1.0, 0.72, 0.26],
			[0.98, 0.85, 0.48],
		];

		function spawnGiftConfetti() {
			giftGroup.updateMatrixWorld(true);
			const origin = giftGroup.localToWorld(new THREE.Vector3(0, giftBodyHeight + giftLidHeight + 0.03, 0));
			const count = 120 + Math.floor(Math.random() * 32);
			for (let i = 0; i < count; i++) {
				const particle = giftConfettiParticles[giftConfettiCursor];
				giftConfettiCursor = (giftConfettiCursor + 1) % giftConfettiMax;
				const angle = Math.random() * TAU;
				const radialSpeed = randRange(0.35, 1.9);
				const color = giftConfettiPalette[Math.floor(Math.random() * giftConfettiPalette.length)];
				particle.active = true;
				particle.x = origin.x + randRange(-0.04, 0.04);
				particle.y = origin.y + randRange(0, 0.06);
				particle.z = origin.z + randRange(-0.04, 0.04);
				particle.vx = Math.cos(angle) * radialSpeed;
				particle.vz = Math.sin(angle) * radialSpeed;
				particle.vy = randRange(1.9, 3.7);
				particle.age = 0;
				particle.life = randRange(1.35, 2.55);
				particle.phase = Math.random() * TAU;
				particle.twinkleSpeed = randRange(4, 9);
				particle.intensity = randRange(0.8, 1.25);
				particle.r = color[0];
				particle.g = color[1];
				particle.b = color[2];
			}
		}

		// --- Голос Санты при открытии подарка --------------------------------
		// Открытие коробки — явное действие пользователя, поэтому звук можно
		// запускать сразу. Уважаем общий выключатель звука у плеера: если
		// клип поставлен на mute, подарок остаётся беззвучным.
		let giftSoundBank = null;
		let giftSoundFailed = false;
		let giftSoundPending = false;
		let giftSoundNodes = [];

		function decodeGiftSoundBank() {
			const source = window.GIFT_SOUND_DATA;
			const OfflineCtor = window.OfflineAudioContext || window.webkitOfflineAudioContext;
			if (!source || typeof atob !== 'function' || !OfflineCtor) {
				giftSoundFailed = true;
				return Promise.resolve(null);
			}
			let decoder;
			try {
				decoder = new OfflineCtor(1, 1, 44100);
			} catch (error) {
				giftSoundFailed = true;
				return Promise.resolve(null);
			}
			function decodeOne(base64) {
				return new Promise(function (resolve) {
					if (typeof base64 !== 'string' || !base64) {
						resolve(null);
						return;
					}
					let bytes;
					try {
						bytes = decodeBase64Audio(base64);
					} catch (error) {
						resolve(null);
						return;
					}
					try {
						decoder.decodeAudioData(
							bytes,
							function (buffer) {
								resolve(buffer);
							},
							function () {
								resolve(null);
							}
						);
					} catch (error) {
						resolve(null);
					}
				});
			}
			return decodeOne(source.santa)
				.then(function (buffer) {
					if (!buffer) {
						giftSoundFailed = true;
						return null;
					}
					giftSoundBank = { santa: buffer };
					if (giftSoundPending) {
						giftSoundPending = false;
						playGiftSoundSequence();
					}
					return giftSoundBank;
				})
				.catch(function () {
					giftSoundFailed = true;
					return null;
				});
		}

		function stopGiftSoundSequence() {
			const nodes = giftSoundNodes.slice();
			giftSoundNodes = [];
			for (let i = 0; i < nodes.length; i++) {
				try {
					nodes[i].stop();
				} catch (error) {
					// Источник уже закончился или ещё не успел стартовать.
				}
			}
		}

		function startGiftSoundSource(buffer, gain, startAt) {
			if (!buffer || !fireworkAudio) return;
			const ctx = fireworkAudio.ctx;
			const source = ctx.createBufferSource();
			const volume = ctx.createGain();
			source.buffer = buffer;
			volume.gain.value = gain;
			source.connect(volume);
			volume.connect(fireworkAudio.master);
			source.start(startAt);
			giftSoundNodes.push(source);
			source.onended = function () {
				const index = giftSoundNodes.indexOf(source);
				if (index >= 0) giftSoundNodes.splice(index, 1);
				try {
					volume.disconnect();
				} catch (error) {
					// Узел уже мог быть отключён вместе с предыдущей попыткой.
				}
			};
		}

		function playGiftSoundSequence() {
			if (giftSoundFailed) return;
			if (!sceneSoundAudible()) return;
			if (!giftSoundBank) {
				giftSoundPending = true;
				return;
			}
			if (!ensureFireworkAudioContext()) return;
			stopGiftSoundSequence();
			const ctx = fireworkAudio.ctx;
			const startAt = ctx.currentTime + 0.012;
			startGiftSoundSource(giftSoundBank.santa, 0.96, startAt);
		}

		if (window.GIFT_SOUND_DATA) {
			trackMediaLoad(decodeGiftSoundBank());
		} else {
			giftSoundFailed = true;
		}

		function triggerGiftEgg() {
			discoverEasterEgg('gift');
			giftCardActive = true;
			giftCardElapsed = 0;
			giftCard.visible = true;
			spawnGiftConfetti();
			playGiftSoundSequence();
		}

		function updateGiftConfetti(time, dt) {
			const drag = Math.exp(-dt * 0.55);
			for (let i = 0; i < giftConfettiMax; i++) {
				const particle = giftConfettiParticles[i];
				const offset = i * 3;
				if (!particle.active) continue;
				particle.age += dt;
				if (particle.age >= particle.life) {
					particle.active = false;
					giftConfettiColors[offset] = 0;
					giftConfettiColors[offset + 1] = 0;
					giftConfettiColors[offset + 2] = 0;
					continue;
				}
				particle.vx *= drag;
				particle.vz *= drag;
				particle.vy -= 3.1 * dt;
				particle.x += particle.vx * dt;
				particle.y += particle.vy * dt;
				particle.z += particle.vz * dt;
				const progress = particle.age / particle.life;
				const fade = Math.pow(1 - progress, 1.3);
				const twinkle = 0.68 + 0.32 * Math.sin(time * particle.twinkleSpeed + particle.phase);
				const brightness = fade * twinkle * particle.intensity;
				giftConfettiPositions[offset] = particle.x;
				giftConfettiPositions[offset + 1] = particle.y;
				giftConfettiPositions[offset + 2] = particle.z;
				giftConfettiColors[offset] = particle.r * brightness;
				giftConfettiColors[offset + 1] = particle.g * brightness;
				giftConfettiColors[offset + 2] = particle.b * brightness;
			}
			giftConfettiPositionAttribute.needsUpdate = true;
			giftConfettiColorAttribute.needsUpdate = true;
		}

		function updateGift(time, dt) {
			const lidTarget = giftCardActive ? 1 : 0;
			giftLidProgress += (lidTarget - giftLidProgress) * (1 - Math.exp(-dt * 9));
			giftLidPivot.rotation.x = -giftLidProgress * 1.14;

			if (giftCardActive) {
				giftCardElapsed += dt;
				const t = giftCardElapsed;
				const rise = smoothStep(0, 0.34, t);
				const fadeIn = smoothStep(0, 0.22, t);
				const fadeOut = 1 - smoothStep(giftCardFadeStart, giftCardDuration, t);
				const opacity = fadeIn * fadeOut;
				const scale = 0.26 + 0.74 * rise;
				giftCard.visible = opacity > 0.005;
				giftCardMaterial.opacity = opacity;
				giftCard.scale.set(3.0 * scale, 2.1 * scale, 1);
				giftCard.position.y = 0.65 + 1.55 * rise + Math.sin(t * 1.8) * 0.03 * rise;
				giftGlow.visible = opacity > 0.005;
				giftGlowMaterial.opacity = opacity * 0.55;
				giftGlow.position.y = giftCard.position.y;
				if (t >= giftCardDuration) {
					giftCardActive = false;
					giftCard.visible = false;
					giftCardMaterial.opacity = 0;
					giftGlow.visible = false;
					giftGlowMaterial.opacity = 0;
				}
			} else {
				giftCard.visible = false;
				giftCardMaterial.opacity = 0;
				giftGlow.visible = false;
				giftGlowMaterial.opacity = 0;
			}

			updateGiftConfetti(time, dt);
		}

		// --- Кино-камера на треноге -----------------------------------------
		// Стоит с противоположной от подарка стороны подиума и смотрит на ёлку.
		// Модель Movie Camera — Grab3D, CC0.
		const cameraRig = new THREE.Group();
		cameraRig.name = 'Кино-камера на треноге';
		cameraRig.position.set(3.8, CFG.podiumHeight + 0.004, 2.2);
		cameraRig.rotation.y = Math.atan2(-cameraRig.position.x, -cameraRig.position.z);
		cameraRig.scale.setScalar(0.75);
		scene.add(cameraRig);

		if (sleighModels && sleighModels.movieCamera) {
			const movieCameraModel = sleighModels.movieCamera;

			movieCameraModel.traverse(function (child) {
				if (!child.isMesh) return;
				child.castShadow = true;
				child.receiveShadow = true;
				if (child.material && child.material.isMeshStandardMaterial) {
					child.material.envMapIntensity = 1.0;
				}
			});

			cameraRig.add(movieCameraModel);

			// Большая невидимая зона клика по всей камере с треногой.
			const cameraHit = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.75, 1.3), hiddenTreeHitMaterial);
			cameraHit.name = 'Зона клика кино-камеры';
			cameraHit.position.set(0, 0.875, 0);
			cameraHit.visible = false;
			cameraHit.userData.easterEgg = 'camera';
			cameraRig.add(cameraHit);
			eggTargets.push(cameraHit);
		} else {
			console.warn('Модель кино-камеры не загрузилась — пасхалка останется без камеры.');
		}

		// --- Серый полосатый кот ----------------------------------------------
		// Стоит прямо на диско-подиуме, без отдельной подставки — как
		// подарочная коробка и кино-камера на треноге.
		if (sleighModels && sleighModels.cat) {
			const catExhibitAngle = -60 * DEG;
			const catExhibitRadius = 4.18;
			const catExhibit = new THREE.Group();
			catExhibit.name = 'Серый полосатый кот';
			catExhibit.position.set(
				Math.sin(catExhibitAngle) * catExhibitRadius,
				CFG.podiumHeight + 0.004,
				Math.cos(catExhibitAngle) * catExhibitRadius
			);
			catExhibit.rotation.y = catExhibitAngle;
			scene.add(catExhibit);

			const catModel = sleighModels.cat;
			catModel.name = 'Серый полосатый кот';
			catModel.traverse(function (child) {
				if (!child.isMesh) return;
				child.castShadow = true;
				child.receiveShadow = true;
				if (child.material && child.material.isMeshStandardMaterial) {
					child.material.envMapIntensity = 0.9;
				}
			});

			const catModelBox = new THREE.Box3().setFromObject(catModel);
			const catModelSize = catModelBox.getSize(new THREE.Vector3());
			const catScale = 1.14 / Math.max(catModelSize.y, 0.001);
			catModel.scale.setScalar(catScale);

			const catScaledBox = new THREE.Box3().setFromObject(catModel);
			const catScaledCenter = catScaledBox.getCenter(new THREE.Vector3());
			catModel.position.x -= catScaledCenter.x;
			catModel.position.z -= catScaledCenter.z;
			catModel.position.y -= catScaledBox.min.y;
			catExhibit.add(catModel);

			// Невидимая зона клика: чуть шире и глубже самой фигуры, чтобы
			// в кота было удобно попасть с любого ракурса.
			const catHitBox = new THREE.Box3().setFromObject(catModel);
			const catHitSize = catHitBox.getSize(new THREE.Vector3());
			const catHitCenter = catHitBox.getCenter(new THREE.Vector3());
			const catHit = new THREE.Mesh(
				new THREE.BoxGeometry(catHitSize.x + 0.18, catHitSize.y + 0.1, catHitSize.z + 0.22),
				hiddenTreeHitMaterial
			);
			catHit.name = 'Зона клика серого полосатого кота';
			catHit.position.copy(catHitCenter);
			catHit.visible = false;
			catHit.userData.easterEgg = 'cat';
			catExhibit.add(catHit);
			eggTargets.push(catHit);
		} else {
			console.warn('Модель серого полосатого кота не загрузилась — пасхалка останется без кота.');
		}

		// --- Снеговик за ёлкой ----------------------------------------------
		const snowmanTreeIndex = miniTreePositions.length ? Math.min(2, miniTreePositions.length - 1) : -1;
		const snowmanGroup = new THREE.Group();
		snowmanGroup.name = 'Снеговик за ёлкой';
		scene.add(snowmanGroup);

		const snowmanBasePosition = new THREE.Vector3(-0.84, 0, -6.94);
		const snowmanTangent = new THREE.Vector3(-0.992, 0, 0.122);
		let snowmanAngle = 0;
		if (snowmanTreeIndex >= 0) {
			const snowmanTree = miniTreePositions[snowmanTreeIndex];
			snowmanAngle = snowmanTree.angle;
			snowmanBasePosition.set(
				snowmanTree.x + Math.sin(snowmanAngle) * 0.55,
				0,
				snowmanTree.z + Math.cos(snowmanAngle) * 0.55
			);
			snowmanTangent.set(Math.cos(snowmanAngle), 0, -Math.sin(snowmanAngle));
		}
		snowmanGroup.position.copy(snowmanBasePosition);

		const snowmanSnowMaterial = new THREE.MeshStandardMaterial({
			color: 0xeff7ff,
			roughness: 0.93,
			metalness: 0.0,
			envMapIntensity: 0.4,
			emissive: 0x0b1a2b,
			emissiveIntensity: 0.07,
		});
		const snowmanCoalMaterial = new THREE.MeshStandardMaterial({
			color: 0x0b1118,
			roughness: 0.72,
			metalness: 0.12,
			envMapIntensity: 0.5,
		});
		const snowmanCarrotMaterial = new THREE.MeshStandardMaterial({
			color: 0xef8c28,
			roughness: 0.62,
			metalness: 0.0,
			envMapIntensity: 0.55,
			emissive: 0x3a1702,
			emissiveIntensity: 0.18,
		});
		const snowmanScarfMaterial = new THREE.MeshStandardMaterial({
			color: 0xc22f42,
			roughness: 0.82,
			metalness: 0.0,
			envMapIntensity: 0.45,
			emissive: 0x290408,
			emissiveIntensity: 0.22,
		});
		const snowmanHatMaterial = new THREE.MeshStandardMaterial({
			color: 0x0c223f,
			roughness: 0.72,
			metalness: 0.02,
			envMapIntensity: 0.5,
		});
		const snowmanArmMaterial = new THREE.MeshStandardMaterial({
			color: 0x4a2d1c,
			roughness: 0.9,
			metalness: 0.0,
			envMapIntensity: 0.35,
		});

		function addSnowmanSphere(radius, y, material) {
			const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 24, 18), material);
			mesh.position.y = y;
			mesh.castShadow = true;
			mesh.receiveShadow = true;
			snowmanGroup.add(mesh);
			return mesh;
		}

		addSnowmanSphere(0.34, 0.34, snowmanSnowMaterial);
		addSnowmanSphere(0.26, 0.82, snowmanSnowMaterial);
		const snowmanHead = addSnowmanSphere(0.19, 1.18, snowmanSnowMaterial);

		const snowmanEyeGeometry = new THREE.SphereGeometry(0.024, 10, 8);
		for (let side = -1; side <= 1; side += 2) {
			const eye = new THREE.Mesh(snowmanEyeGeometry, snowmanCoalMaterial);
			eye.position.set(side * 0.07, 0.03, 0.178);
			snowmanHead.add(eye);
		}

		const snowmanNose = new THREE.Mesh(new THREE.ConeGeometry(0.044, 0.2, 12), snowmanCarrotMaterial);
		snowmanNose.position.set(0, -0.02, 0.275);
		snowmanNose.rotation.x = Math.PI / 2;
		snowmanNose.castShadow = true;
		snowmanHead.add(snowmanNose);

		const snowmanButtonGeometry = new THREE.SphereGeometry(0.023, 10, 8);
		const snowmanButtonPositions = [
			[0, 0.95, 0.225],
			[0, 0.82, 0.258],
			[0, 0.69, 0.225],
		];
		for (let i = 0; i < snowmanButtonPositions.length; i++) {
			const button = new THREE.Mesh(snowmanButtonGeometry, snowmanCoalMaterial);
			button.position.set(snowmanButtonPositions[i][0], snowmanButtonPositions[i][1], snowmanButtonPositions[i][2]);
			snowmanGroup.add(button);
		}

		const snowmanScarf = new THREE.Mesh(new THREE.TorusGeometry(0.168, 0.046, 8, 20), snowmanScarfMaterial);
		snowmanScarf.position.y = 1.02;
		snowmanScarf.rotation.x = Math.PI / 2;
		snowmanScarf.castShadow = true;
		snowmanGroup.add(snowmanScarf);

		const snowmanScarfTail = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.29, 0.028), snowmanScarfMaterial);
		snowmanScarfTail.position.set(0.075, 0.88, 0.247);
		snowmanScarfTail.rotation.z = 0.12;
		snowmanScarfTail.castShadow = true;
		snowmanGroup.add(snowmanScarfTail);

		const snowmanHatBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.215, 0.215, 0.04, 24), snowmanHatMaterial);
		snowmanHatBrim.position.y = 0.195;
		snowmanHatBrim.castShadow = true;
		snowmanHead.add(snowmanHatBrim);

		const snowmanHatCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.155, 0.23, 24), snowmanHatMaterial);
		snowmanHatCrown.position.y = 0.31;
		snowmanHatCrown.castShadow = true;
		snowmanHead.add(snowmanHatCrown);

		const snowmanHatBand = new THREE.Mesh(
			new THREE.CylinderGeometry(0.156, 0.157, 0.03, 24, 1, true),
			giftGoldMaterial
		);
		snowmanHatBand.position.y = 0.235;
		snowmanHead.add(snowmanHatBand);

		const snowmanRightArmPivot = new THREE.Group();
		snowmanRightArmPivot.position.set(0.24, 0.88, 0.02);
		snowmanGroup.add(snowmanRightArmPivot);

		const snowmanRightArm = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.026, 0.42, 6), snowmanArmMaterial);
		snowmanRightArm.position.x = 0.21;
		snowmanRightArm.rotation.z = -Math.PI / 2;
		snowmanRightArm.castShadow = true;
		snowmanRightArmPivot.add(snowmanRightArm);

		const snowmanRightTwig = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.015, 0.16, 5), snowmanArmMaterial);
		snowmanRightTwig.position.set(0.33, 0.045, 0);
		snowmanRightTwig.rotation.z = -Math.PI / 2 + 0.85;
		snowmanRightTwig.castShadow = true;
		snowmanRightArmPivot.add(snowmanRightTwig);

		const snowmanHandAnchor = new THREE.Object3D();
		snowmanHandAnchor.position.set(0.39, 0, 0);
		snowmanRightArmPivot.add(snowmanHandAnchor);

		const snowmanLeftArmPivot = new THREE.Group();
		snowmanLeftArmPivot.position.set(-0.24, 0.88, 0.02);
		snowmanLeftArmPivot.rotation.z = 0.35;
		snowmanGroup.add(snowmanLeftArmPivot);

		const snowmanLeftArm = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.026, 0.42, 6), snowmanArmMaterial);
		snowmanLeftArm.position.x = -0.21;
		snowmanLeftArm.rotation.z = Math.PI / 2;
		snowmanLeftArm.castShadow = true;
		snowmanLeftArmPivot.add(snowmanLeftArm);

		const snowmanHit = new THREE.Mesh(new THREE.SphereGeometry(0.72, 12, 8), hiddenTreeHitMaterial);
		snowmanHit.position.y = 0.78;
		snowmanHit.visible = false;
		snowmanHit.userData.easterEgg = 'snowman';
		snowmanGroup.add(snowmanHit);
		eggTargets.push(snowmanHit);

		const snowmanRightArmRest = -0.3;
		snowmanRightArmPivot.rotation.z = snowmanRightArmRest;
		const SNOWMAN_PEEK_DISTANCE = 0.72;

		const snowballMaterial = new THREE.MeshStandardMaterial({
			color: 0xf4fbff,
			roughness: 0.86,
			metalness: 0.0,
			envMapIntensity: 0.45,
		});
		const snowball = new THREE.Mesh(new THREE.SphereGeometry(0.13, 18, 14), snowballMaterial);
		snowball.name = 'Снежок в экран';
		snowball.visible = false;
		scene.add(snowball);

		// --- Звук снежка ----------------------------------------------------
		// Свист полёта синтезируется: две полосы шума (воздух и высокий
		// «свист») разгоняются по частоте и громкости к моменту попадания.
		// Запись удара в стекло встроена в vendor/snowball-sounds-data.js
		// (juskiddink, Freesound #65927, CC BY 4.0).
		let snowballImpactBuffer = null;

		function decodeSnowballImpact() {
			const source = window.SNOWBALL_SOUND_DATA;
			const OfflineCtor = window.OfflineAudioContext || window.webkitOfflineAudioContext;
			if (!source || typeof source.impact !== 'string' || typeof atob !== 'function' || !OfflineCtor) {
				return Promise.resolve(null);
			}
			let decoder;
			try {
				decoder = new OfflineCtor(1, 1, 44100);
			} catch (error) {
				return Promise.resolve(null);
			}
			let bytes;
			try {
				bytes = decodeBase64Audio(source.impact);
			} catch (error) {
				return Promise.resolve(null);
			}
			return new Promise(function (resolve) {
				try {
					decoder.decodeAudioData(
						bytes,
						function (buffer) {
							snowballImpactBuffer = buffer || null;
							resolve(snowballImpactBuffer);
						},
						function () {
							resolve(null);
						}
					);
				} catch (error) {
					resolve(null);
				}
			});
		}

		if (window.SNOWBALL_SOUND_DATA) {
			trackMediaLoad(decodeSnowballImpact());
		}

		function playSnowballFlightSound(duration) {
			if (!sceneSoundAudible()) return;
			if (!ensureFireworkAudioContext()) return;
			const ctx = fireworkAudio.ctx;
			resumeFireworkAudio();
			const flightDuration = clamp(duration, 0.35, 1.2);
			const now = ctx.currentTime + 0.01;
			const pitch = randRange(0.93, 1.08);

			const source = ctx.createBufferSource();
			source.buffer = fireworkAudio.noise;

			const airFilter = ctx.createBiquadFilter();
			airFilter.type = 'bandpass';
			airFilter.Q.value = 0.85;
			airFilter.frequency.setValueAtTime(420 * pitch, now);
			airFilter.frequency.exponentialRampToValueAtTime(1250 * pitch, now + flightDuration * 0.86);
			airFilter.frequency.exponentialRampToValueAtTime(980 * pitch, now + flightDuration);

			const whistleFilter = ctx.createBiquadFilter();
			whistleFilter.type = 'bandpass';
			whistleFilter.Q.value = 3.2;
			whistleFilter.frequency.setValueAtTime(1100 * pitch, now);
			whistleFilter.frequency.exponentialRampToValueAtTime(2500 * pitch, now + flightDuration * 0.9);
			whistleFilter.frequency.exponentialRampToValueAtTime(2150 * pitch, now + flightDuration);

			const airGain = ctx.createGain();
			airGain.gain.setValueAtTime(0.0001, now);
			airGain.gain.exponentialRampToValueAtTime(0.3, now + flightDuration * 0.28);
			airGain.gain.exponentialRampToValueAtTime(0.62, now + flightDuration * 0.88);
			airGain.gain.exponentialRampToValueAtTime(0.0001, now + flightDuration);

			const whistleGain = ctx.createGain();
			whistleGain.gain.setValueAtTime(0.0001, now);
			whistleGain.gain.exponentialRampToValueAtTime(0.12, now + flightDuration * 0.3);
			whistleGain.gain.exponentialRampToValueAtTime(0.3, now + flightDuration * 0.9);
			whistleGain.gain.exponentialRampToValueAtTime(0.0001, now + flightDuration);

			source.connect(airFilter);
			airFilter.connect(airGain);
			airGain.connect(fireworkAudio.master);
			source.connect(whistleFilter);
			whistleFilter.connect(whistleGain);
			whistleGain.connect(fireworkAudio.master);

			source.start(now, randRange(0, 1.2));
			source.stop(now + flightDuration + 0.05);
		}

		function playSnowballImpactSound() {
			if (!snowballImpactBuffer) return;
			if (!sceneSoundAudible()) return;
			if (!ensureFireworkAudioContext()) return;
			const ctx = fireworkAudio.ctx;
			resumeFireworkAudio();
			const source = ctx.createBufferSource();
			const gain = ctx.createGain();
			source.buffer = snowballImpactBuffer;
			source.playbackRate.value = randRange(0.95, 1.06);
			gain.gain.value = randRange(0.86, 1.0);
			source.connect(gain);
			gain.connect(fireworkAudio.master);
			source.start(ctx.currentTime + 0.004);
		}

		function triggerSnowmanEgg() {
			discoverEasterEgg('snowman');
			snowmanWaveTimer = 2.2;
			snowmanWavePhase = 0;
			snowmanThrowTimer = 0.3;
		}

		function launchSnowball() {
			if (snowballFlight) return;
			snowmanGroup.updateMatrixWorld(true);
			const start = new THREE.Vector3();
			snowmanHandAnchor.getWorldPosition(start);
			snowballFlight = {
				start: start,
				elapsed: 0,
				duration: 0.78,
			};
			snowball.position.copy(start);
			snowball.scale.setScalar(0.7);
			snowball.visible = true;
			playSnowballFlightSound(snowballFlight.duration);
		}

		function updateSnowman(dt, time) {
			const cameraAngle = orbit.autoAngle + orbit.yaw;
			let angleDifference = cameraAngle - snowmanAngle;
			while (angleDifference > Math.PI) angleDifference -= TAU;
			while (angleDifference < -Math.PI) angleDifference += TAU;
			const wantsPeek = Math.abs(angleDifference) > 48 * DEG && Math.abs(angleDifference) < 152 * DEG;
			const peekTarget = wantsPeek ? 1 : 0;
			const peekRate = peekTarget ? 1.55 : 8.5;
			snowmanPeekProgress += (peekTarget - snowmanPeekProgress) * (1 - Math.exp(-dt * peekRate));

			snowmanGroup.position
				.copy(snowmanBasePosition)
				.addScaledVector(snowmanTangent, SNOWMAN_PEEK_DISTANCE * snowmanPeekProgress);
			snowmanGroup.position.y = Math.sin(time * 1.45) * 0.008 * snowmanPeekProgress;

			const cameraYaw = Math.atan2(
				camera.position.x - snowmanGroup.position.x,
				camera.position.z - snowmanGroup.position.z
			);
			snowmanGroup.rotation.y = cameraYaw;

			if (snowmanWaveTimer > 0) {
				snowmanWaveTimer = Math.max(0, snowmanWaveTimer - dt);
			}
			const waveTarget = snowmanWaveTimer > 0 ? 1 : 0;
			snowmanArmRaise += (waveTarget - snowmanArmRaise) * (1 - Math.exp(-dt * 10));
			snowmanWavePhase += dt * 11;
			snowmanRightArmPivot.rotation.z =
				snowmanRightArmRest + snowmanArmRaise * (0.95 + Math.sin(snowmanWavePhase) * 0.28);

			if (snowmanThrowTimer > 0) {
				snowmanThrowTimer -= dt;
				if (snowmanThrowTimer <= 0 && !snowballFlight) {
					launchSnowball();
				}
			}

			if (snowballFlight) {
				snowballFlight.elapsed += dt;
				const raw = clamp(snowballFlight.elapsed / snowballFlight.duration, 0, 1);
				const eased = Math.pow(raw, 1.85);
				const cameraForward = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
				const end = camera.position.clone().addScaledVector(cameraForward, 0.55);
				const position = snowballFlight.start.clone().lerp(end, eased);
				position.y += Math.sin(Math.PI * eased) * 0.58;
				snowball.position.copy(position);
				snowball.scale.setScalar(0.65 + eased * 1.25);
				if (raw >= 0.985) {
					triggerSnowSplat();
					playSnowballImpactSound();
					snowballFlight = null;
					snowball.visible = false;
				}
			}
		}

		function updateEasterEggs(dt, time) {
			updateClipFireworkCue(time);
			updateFireworks(time, dt);
			updateMeteors(time, dt);
			updateAurora(time, dt);
			updateGift(time, dt);
			updateSnowman(dt, time);
		}

		// --- Камера и орбита ---------------------------------------------
		const orbit = {
			autoAngle: CFG.orbitStartAngle,
			yaw: 0,
			elevation: CFG.elevation,
			baseDistance: 11,
			zoom: 100 / CFG.autoZoomMinPercent,
			paused: false,
			dragging: false,
			dragVelocity: 0,
			dragElevationVelocity: 0,
			inertiaVelocity: 0,
			elevationInertiaVelocity: 0,
		};

		// Плавное случайное изменение наклона камеры: выбираем новый угол
		// в заданном диапазоне, затем переходим к нему по ease-кривой.
		const autoElevation = {
			from: orbit.elevation,
			to: orbit.elevation,
			elapsed: 0,
			duration: 1,
			active: false,
			idle: randRange(CFG.autoElevationPauseMin, CFG.autoElevationPauseMax),
		};

		// Циклическое приближение: плавная волна между 100% и 160%.
		const autoZoom = {
			phase: 0,
			hold: 0,
		};

		function nextAutoElevationTarget() {
			const min = CFG.autoElevationMin;
			const max = CFG.autoElevationMax;
			const minDelta = 2.4 * DEG;
			let target = randRange(min, max);

			// Не выбираем угол почти равный текущему: движение должно читаться.
			if (Math.abs(target - orbit.elevation) < minDelta) {
				const direction = Math.random() < 0.5 ? -1 : 1;
				const shift = randRange(minDelta, minDelta * 2);
				target = orbit.elevation + direction * shift;
				if (target < min || target > max) {
					target = orbit.elevation - direction * shift;
				}
				target = clamp(target, min, max);
			}

			return target;
		}

		function startAutoElevation() {
			autoElevation.from = orbit.elevation;
			autoElevation.to = nextAutoElevationTarget();
			autoElevation.elapsed = 0;
			const speedScale = Math.max(0.1, Number(CFG.autoElevationSpeedScale) || 1);
			autoElevation.duration = randRange(CFG.autoElevationMoveMin, CFG.autoElevationMoveMax) / speedScale;
			autoElevation.active = true;
		}

		function updateAutoElevation(dt) {
			if (orbit.paused || orbit.dragging) return;

			if (autoElevation.active) {
				autoElevation.elapsed = Math.min(autoElevation.elapsed + dt, autoElevation.duration);
				const t = smootherStep(autoElevation.elapsed / autoElevation.duration);
				orbit.elevation = lerp(autoElevation.from, autoElevation.to, t);

				if (autoElevation.elapsed >= autoElevation.duration) {
					autoElevation.active = false;
					orbit.elevation = autoElevation.to;
					autoElevation.idle = randRange(CFG.autoElevationPauseMin, CFG.autoElevationPauseMax);
				}
			} else {
				autoElevation.idle -= dt;
				if (autoElevation.idle <= 0) {
					startAutoElevation();
				}
			}
		}

		function autoZoomPercentAt(phase) {
			const min = CFG.autoZoomMinPercent;
			const max = CFG.autoZoomMaxPercent;
			return min + ((max - min) * (1 - Math.cos(phase))) / 2;
		}

		function syncAutoZoomPhaseToCurrentZoom() {
			const min = CFG.autoZoomMinPercent;
			const max = CFG.autoZoomMaxPercent;
			const percent = clamp(100 / orbit.zoom, min, max);
			const span = max - min;
			const u = span > 0 ? (percent - min) / span : 0;
			const angle = Math.acos(clamp(1 - 2 * u, -1, 1));
			const direction = Math.sin(autoZoom.phase) >= 0 ? 1 : -1;
			autoZoom.phase = direction >= 0 ? angle : TAU - angle;
		}

		function updateAutoZoom(dt) {
			if (autoZoom.hold > 0) {
				autoZoom.hold = Math.max(0, autoZoom.hold - dt);
			}

			if (orbit.paused || orbit.dragging) return;
			if (autoZoom.hold > 0) return;

			const halfSeconds = Math.max(0.1, Number(CFG.autoZoomHalfSeconds) || 15);
			autoZoom.phase = (autoZoom.phase + (dt * Math.PI) / halfSeconds) % TAU;
			const percent = autoZoomPercentAt(autoZoom.phase);
			orbit.zoom = clamp(100 / percent, CFG.minZoom, CFG.maxZoom);
			syncZoomUi();
		}

		function computeCameraDistance(aspect) {
			const verticalFov = CFG.fov * DEG;
			const horizontalFov = 2 * Math.atan(Math.tan(verticalFov / 2) * Math.max(0.1, aspect));
			const distanceByHeight = CFG.visibleHeight / (2 * Math.tan(verticalFov / 2));
			const distanceByWidth = CFG.visibleWidth / (2 * Math.tan(horizontalFov / 2));
			return Math.max(distanceByHeight, distanceByWidth);
		}

		function updateMoonLight() {
			// Переносим направление «на луну» из пространства камеры в мир.
			moonLightWorldDirection.copy(moonLightCameraDirection).applyQuaternion(camera.quaternion);
			keyLight.position.copy(target).addScaledVector(moonLightWorldDirection, 18);
		}

		function updateCamera() {
			const angle = orbit.autoAngle + orbit.yaw;
			const cosElevation = Math.cos(orbit.elevation);
			const sinElevation = Math.sin(orbit.elevation);
			const distance = orbit.baseDistance * orbit.zoom;
			const horizontalDistance = cosElevation * distance;

			camera.position.set(
				Math.sin(angle) * horizontalDistance,
				target.y + sinElevation * distance,
				Math.cos(angle) * horizontalDistance
			);
			camera.lookAt(target);

			updateMoonLight();

			// Гало всегда остаётся позади букв относительно камеры.
			const horizontalLength = Math.hypot(camera.position.x, camera.position.z) || 1;
			halo.position.set(
				(-camera.position.x / horizontalLength) * 5.2,
				target.y + 1.0,
				(-camera.position.z / horizontalLength) * 5.2
			);
		}

		function resize() {
			const width = stage.clientWidth;
			const height = stage.clientHeight;
			if (width < 2 || height < 2) return;

			const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
			renderer.setPixelRatio(pixelRatio);
			renderer.setSize(width, height, false);

			camera.aspect = width / height;
			camera.updateProjectionMatrix();

			// Камера по умолчанию отодвинута чуть дальше; zoom=1 — это
			// кадр по умолчанию, а колесо/щипок/кнопки меняют приближение.
			orbit.baseDistance = computeCameraDistance(camera.aspect) * CFG.cameraPullback;

			// Размер точки подбираем так, чтобы снежинка в центре кадра
			// занимала примерно CFG.snowSizePx CSS-пикселей.
			snowPointsMaterial.size = (CFG.snowSizePx * 2 * orbit.baseDistance) / height;

			if (Math.abs(camera.aspect - skyAspect) > 0.01) {
				refreshSky(camera.aspect);
			}
			const auroraHeight = 2 * Math.tan((CFG.fov * DEG) / 2) * AURORA_DISTANCE;
			auroraPlane.scale.set(auroraHeight * camera.aspect, auroraHeight, 1);
			updateCamera();
		}

		function syncZoomUi() {
			if (zoomValue) {
				const text = Math.round(100 / orbit.zoom) + '%';
				if (zoomValue.textContent !== text) zoomValue.textContent = text;
			}
			if (zoomInButton) {
				zoomInButton.disabled = orbit.zoom <= CFG.minZoom + 1e-4;
			}
			if (zoomOutButton) {
				zoomOutButton.disabled = orbit.zoom >= CFG.maxZoom - 1e-4;
			}
		}

		function setZoom(value, fromUser) {
			orbit.zoom = clamp(value, CFG.minZoom, CFG.maxZoom);
			if (fromUser) {
				autoZoom.hold = !orbit.paused && !orbit.dragging ? CFG.autoZoomManualHoldSeconds : 0;
				syncAutoZoomPhaseToCurrentZoom();
			}
			syncZoomUi();
			updateCamera();
		}

		// --- Взаимодействие ----------------------------------------------
		const activePointers = new Map();
		let dragPointerId = null;
		let lastPointerX = 0;
		let lastPointerY = 0;
		let lastDragMoveAt = 0;
		let pinchState = null;
		let clickCandidate = null;

		function pointerDistance() {
			if (activePointers.size < 2) return 0;
			const iterator = activePointers.values();
			const first = iterator.next().value;
			const second = iterator.next().value;
			return Math.hypot(first.x - second.x, first.y - second.y);
		}

		function startDragWith(pointerId) {
			const point = activePointers.get(pointerId);
			if (!point) {
				dragPointerId = null;
				return;
			}
			dragPointerId = pointerId;
			lastPointerX = point.x;
			lastPointerY = point.y;
			lastDragMoveAt = performance.now();
			orbit.dragVelocity = 0;
			orbit.dragElevationVelocity = 0;
			pinchState = null;
		}

		canvas.addEventListener('pointerdown', function (event) {
			if (event.pointerType === 'mouse' && event.button !== 0) return;

			activePointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
			orbit.dragging = true;
			orbit.inertiaVelocity = 0;
			orbit.elevationInertiaVelocity = 0;
			orbit.dragVelocity = 0;
			orbit.dragElevationVelocity = 0;
			canvas.classList.remove('is-hot');
			autoElevation.active = false;
			autoElevation.idle = randRange(CFG.autoElevationPauseMin, CFG.autoElevationPauseMax);
			canvas.classList.add('is-dragging');

			try {
				canvas.setPointerCapture(event.pointerId);
			} catch (error) {
				// В некоторых браузерах захват указателя может быть недоступен.
			}

			if (activePointers.size === 1) {
				clickCandidate = {
					pointerId: event.pointerId,
					x: event.clientX,
					y: event.clientY,
					time: performance.now(),
					moved: false,
				};
				startDragWith(event.pointerId);
			} else {
				clickCandidate = null;
				dragPointerId = null;
				orbit.dragVelocity = 0;
				orbit.dragElevationVelocity = 0;
				pinchState = {
					startDistance: Math.max(1, pointerDistance()),
					startZoom: orbit.zoom,
				};
			}
		});

		canvas.addEventListener('pointermove', function (event) {
			const pointer = activePointers.get(event.pointerId);
			if (!pointer) {
				if (event.pointerType === 'mouse') {
					eggHandleHover(event.clientX, event.clientY);
				}
				return;
			}

			pointer.x = event.clientX;
			pointer.y = event.clientY;

			if (clickCandidate && clickCandidate.pointerId === event.pointerId && !clickCandidate.moved) {
				const clickDx = event.clientX - clickCandidate.x;
				const clickDy = event.clientY - clickCandidate.y;
				const clickLimit = event.pointerType === 'touch' ? 14 : 8;
				if (clickDx * clickDx + clickDy * clickDy > clickLimit * clickLimit) {
					clickCandidate.moved = true;
				}
			}

			if (activePointers.size >= 2 && pinchState) {
				const distance = Math.max(1, pointerDistance());
				setZoom(pinchState.startZoom * (pinchState.startDistance / distance), true);
				return;
			}

			if (event.pointerId !== dragPointerId) return;

			const deltaX = event.clientX - lastPointerX;
			const deltaY = event.clientY - lastPointerY;
			lastPointerX = event.clientX;
			lastPointerY = event.clientY;

			const now = performance.now();
			const yawDelta = -deltaX * 0.006;
			const elevationDelta = -deltaY * 0.004;
			orbit.yaw += yawDelta;
			const moveDt = (now - lastDragMoveAt) / 1000;
			if (moveDt > 0.001 && moveDt < 0.1) {
				const instantVelocity = yawDelta / moveDt;
				orbit.dragVelocity += (instantVelocity - orbit.dragVelocity) * 0.6;
				const instantElevationVelocity = elevationDelta / moveDt;
				orbit.dragElevationVelocity += (instantElevationVelocity - orbit.dragElevationVelocity) * 0.6;
			} else if (moveDt >= 0.1) {
				orbit.dragVelocity = 0;
				orbit.dragElevationVelocity = 0;
			}
			lastDragMoveAt = now;
			orbit.elevation = clamp(orbit.elevation + elevationDelta, CFG.minElevation, CFG.maxElevation);
		});

		function releasePointer(event) {
			if (!activePointers.has(event.pointerId)) return;

			const releasedCandidate = clickCandidate && clickCandidate.pointerId === event.pointerId ? clickCandidate : null;
			const hadSinglePointer = activePointers.size === 1;
			activePointers.delete(event.pointerId);

			try {
				canvas.releasePointerCapture(event.pointerId);
			} catch (error) {
				// Игнорируем: указатель уже мог быть отпущен.
			}

			if (activePointers.size === 0) {
				const releaseAge = (performance.now() - lastDragMoveAt) / 1000;
				const releaseSpeed = orbit.dragVelocity;
				const releaseElevationSpeed = orbit.dragElevationVelocity;
				const releaseIsRecent = event.type === 'pointerup' && releaseAge >= 0 && releaseAge <= 0.15;
				const applyInertia = releaseIsRecent && Math.abs(releaseSpeed) >= CFG.orbitInertiaMinSpeed;
				orbit.inertiaVelocity = applyInertia
					? clamp(releaseSpeed, -CFG.orbitInertiaMaxSpeed, CFG.orbitInertiaMaxSpeed)
					: 0;
				const applyElevationInertia = releaseIsRecent && Math.abs(releaseElevationSpeed) >= CFG.orbitInertiaMinSpeed;
				orbit.elevationInertiaVelocity = applyElevationInertia
					? clamp(releaseElevationSpeed, -CFG.orbitInertiaMaxSpeed, CFG.orbitInertiaMaxSpeed)
					: 0;
				dragPointerId = null;
				pinchState = null;
				orbit.dragging = false;
				orbit.dragVelocity = 0;
				orbit.dragElevationVelocity = 0;
				canvas.classList.remove('is-dragging');
				if (
					event.type === 'pointerup' &&
					hadSinglePointer &&
					releasedCandidate &&
					!releasedCandidate.moved &&
					performance.now() - releasedCandidate.time <= 750
				) {
					eggHandleClick(event.clientX, event.clientY);
				}
			} else if (activePointers.size === 1) {
				startDragWith(activePointers.keys().next().value);
			} else {
				dragPointerId = null;
				pinchState = {
					startDistance: Math.max(1, pointerDistance()),
					startZoom: orbit.zoom,
				};
			}
			clickCandidate = null;
		}

		canvas.addEventListener('pointerup', releasePointer);
		canvas.addEventListener('pointercancel', releasePointer);
		canvas.addEventListener('lostpointercapture', releasePointer);
		canvas.addEventListener('pointerleave', function () {
			canvas.classList.remove('is-hot');
		});

		canvas.addEventListener(
			'wheel',
			function (event) {
				event.preventDefault();
				const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 100 : 1;
				setZoom(orbit.zoom * Math.exp(event.deltaY * unit * 0.001), true);
			},
			{ passive: false }
		);

		if (zoomInButton) {
			zoomInButton.addEventListener('click', function () {
				setZoom(orbit.zoom / CFG.zoomStep, true);
			});
		}

		if (zoomOutButton) {
			zoomOutButton.addEventListener('click', function () {
				setZoom(orbit.zoom * CFG.zoomStep, true);
			});
		}

		if (rotationBtn) {
			rotationBtn.setAttribute('aria-pressed', 'false');
			rotationBtn.addEventListener('click', function () {
				orbit.paused = !orbit.paused;
				if (orbit.paused) {
					orbit.inertiaVelocity = 0;
					orbit.elevationInertiaVelocity = 0;
				}
				rotationBtn.textContent = orbit.paused ? 'Продолжить вращение' : 'Пауза вращения';
				rotationBtn.setAttribute('aria-pressed', orbit.paused ? 'true' : 'false');
			});
		}

		if (snowRange) {
			snowRange.addEventListener('input', function () {
				snowRamp.enabled = false;
				snowRamp.finished = true;
				setSnowPercent(Number(snowRange.value), false);
			});
		}

		function syncRangeFill(input) {
			if (!input) return;
			const min = Number(input.min);
			const max = Number(input.max);
			const value = Number(input.value);
			if (!Number.isFinite(min) || !Number.isFinite(max) || !Number.isFinite(value) || max <= min) {
				return;
			}
			const fill = ((value - min) / (max - min)) * 100;
			input.style.setProperty('--fill', fill.toFixed(1) + '%');
		}

		function applyLightingControl() {
			if (!lightingRange) return;
			const value = Number(lightingRange.value);
			if (!Number.isFinite(value)) return;
			lightingGain = clamp(value / 100, 0, 2);
			if (lightingOutput) lightingOutput.textContent = Math.round(value) + '%';
			syncRangeFill(lightingRange);
			applyLightingGain();
		}

		function applySpotlightControl() {
			if (!spotlightRange) return;
			const value = Number(spotlightRange.value);
			if (!Number.isFinite(value)) return;
			spotlightGain = clamp(value / 100, 0, 2);
			if (spotlightOutput) {
				spotlightOutput.textContent = Math.round(value) + '%';
			}
			syncRangeFill(spotlightRange);
		}

		if (lightingRange) {
			lightingRange.addEventListener('input', applyLightingControl);
		}
		if (spotlightRange) {
			spotlightRange.addEventListener('input', applySpotlightControl);
		}

		canvas.addEventListener('webglcontextlost', function (event) {
			event.preventDefault();
			showFallback('Контекст WebGL был потерян. Обновите страницу — снегопад снова оживёт.');
		});

		// --- Стартовое состояние -----------------------------------------
		let initialPercent = CFG.defaultSnowPercent;
		if (snowRange) {
			const parsed = Number(snowRange.value);
			if (Number.isFinite(parsed)) initialPercent = parsed;
		}
		setSnowPercent(initialPercent, true);
		applyLightingControl();
		applySpotlightControl();

		if (startButton) {
			startButton.addEventListener('click', function () {
				if (intro.started || startButton.disabled) return;
				intro.started = true;
				stage.classList.add('is-started');
				if (startScreen) startScreen.setAttribute('aria-hidden', 'true');
				if (window.SnowClip && typeof window.SnowClip.start === 'function') {
					window.SnowClip.start();
				}
			});
		}

		refreshSky(1.6);
		resize();
		setZoom(orbit.zoom);

		if (typeof ResizeObserver !== 'undefined') {
			const observer = new ResizeObserver(function () {
				resize();
			});
			observer.observe(stage);
		}
		window.addEventListener('resize', resize);

		// --- Анимация -----------------------------------------------------
		let previousTime = performance.now();
		let firstRenderDone = false;
		let startScreenReady = false;
		let fpsElapsed = 0;
		let fpsFrames = 0;
		// Временный отладочный индикатор угла поворота сцены после FPS.
		let sceneAngleElapsed = 0;

		function animate(now) {
			requestAnimationFrame(animate);

			const timestamp = typeof now === 'number' ? now : performance.now();
			let rawDt = (timestamp - previousTime) / 1000;
			previousTime = timestamp;
			if (!Number.isFinite(rawDt) || rawDt < 0) rawDt = 0;

			// FPS считаем по реальному времени, сглаживая за полсекунды.
			// Длинные кадры тоже учитываем: иначе на медленном GPU счётчик
			// навсегда остаётся на «—». Отбрасываем только паузы больше
			// 10 секунд (возврат из фона вкладки), чтобы они не искажали среднее.
			if (rawDt > 0 && rawDt < 10) {
				fpsElapsed += rawDt;
				fpsFrames++;
				if (fpsElapsed >= 0.5) {
					if (fpsValue) fpsValue.textContent = String(Math.round(fpsFrames / fpsElapsed));
					fpsElapsed = 0;
					fpsFrames = 0;
				}
			}

			// Реальное время ограничиваем только на случай возврата из фона.
			const frameDt = Math.min(rawDt, 0.5);

			// --- Вступление ---------------------------------------------------
			// Его часы идут независимо от анимации сцены: карточки модулей
			// успевают вылететь даже при нулевой simulationTime.
			if (!intro.finished) {
				intro.elapsed += frameDt;
				// Карточки вылетают сразу, а до нажатия «НАЧИНАЕМ» вступление
				// останавливается ровно перед проявлением видеокарточек.
				if (!intro.started && intro.elapsed > intro.revealStart) intro.elapsed = intro.revealStart;
			}
			const revealElapsed = intro.elapsed - intro.revealStart;

			if (intro.started && !intro.revealed && revealElapsed >= 0) {
				intro.revealed = true;
				finishModuleCardFlights();
				if (!intro.clipStarted) {
					intro.clipStarted = true;
					if (window.SnowClip && typeof window.SnowClip.start === 'function') {
						window.SnowClip.start();
					}
				}
			}

			if (intro.revealed) {
				const revealProgress = clamp(revealElapsed / intro.revealSeconds, 0, 1);
				applyLightingGain();
				if (revealProgress >= 1) intro.finished = true;
			}
			const sceneActive = intro.revealed;

			updateSnowRamp(sceneActive, timestamp);

			if (!orbit.dragging && orbit.inertiaVelocity !== 0) {
				orbit.yaw += orbit.inertiaVelocity * frameDt;
				orbit.inertiaVelocity *= Math.exp(-frameDt / CFG.orbitInertiaDecaySeconds);
				if (Math.abs(orbit.inertiaVelocity) < CFG.orbitInertiaStopSpeed) {
					orbit.inertiaVelocity = 0;
				}
			}

			if (!orbit.dragging && orbit.elevationInertiaVelocity !== 0) {
				orbit.elevation += orbit.elevationInertiaVelocity * frameDt;
				if (orbit.elevation < CFG.minElevation || orbit.elevation > CFG.maxElevation) {
					orbit.elevation = clamp(orbit.elevation, CFG.minElevation, CFG.maxElevation);
					orbit.elevationInertiaVelocity = 0;
				} else {
					orbit.elevationInertiaVelocity *= Math.exp(-frameDt / CFG.orbitInertiaDecaySeconds);
					if (Math.abs(orbit.elevationInertiaVelocity) < CFG.orbitInertiaStopSpeed) {
						orbit.elevationInertiaVelocity = 0;
					}
				}
			}

			if (sceneActive && !orbit.paused && !orbit.dragging) {
				orbit.autoAngle += (frameDt * TAU) / CFG.orbitSeconds;
			}

			// При низком FPS дробим шаг: снегопад и вращение остаются в реальном времени.
			const steps = Math.max(1, Math.ceil(frameDt / 0.05));
			const stepDt = frameDt / steps;
			if (sceneActive) {
				for (let step = 0; step < steps; step++) {
					simulationTime += stepDt;
					updateSnowfall(stepDt, simulationTime);
				}
			}

			if (sceneActive) {
				updateAutoZoom(frameDt);
				updateAutoElevation(frameDt);
			}
			updateCamera();
			if (!sceneActive) {
				updateModuleCardFlights(intro.elapsed);
			}
			if (sceneActive) {
				updateEasterEggs(frameDt, simulationTime);
			}

			const clipVideo = window.SnowClip && window.SnowClip.video;
			// Тот же пульс, что и у надписи, передаём карточкам. На старте ролика
			// (в том числе после перемотки на 00:00) первые удары приходятся на
			// проявление сцены и выглядят как резкие вспышки экрана. Плавно
			// включаем реакцию на ритм только после короткого вступления: сама
			// анимация сцены при этом не останавливается.
			const rawBeatPulse =
				window.SnowClip && typeof window.SnowClip.getPulse === 'function' ? window.SnowClip.getPulse(frameDt) : 0;
			const clipTime =
				clipVideo && Number.isFinite(clipVideo.currentTime) ? clipVideo.currentTime : CFG.beatIntroHoldSeconds;
			const beatLeadIn = smoothStep(
				0,
				1,
				clamp((clipTime - CFG.beatIntroHoldSeconds) / CFG.beatIntroFadeSeconds, 0, 1)
			);
			const beatPulse = rawBeatPulse * beatLeadIn;
			const floorTime = clipVideo && !clipVideo.paused ? clipVideo.currentTime : simulationTime;
      updateDiscoFloor(beatPulse, floorTime);
      updateGarland(beatPulse, floorTime, sceneActive ? frameDt : 0);
      haloMaterial.opacity = 0.26 * introFx.glow;
      snowPointsMaterial.opacity = 0.86 * introFx.glow;
      if (sceneActive) {
				updateSleigh(simulationTime, frameDt);
				updateSleighTrail(simulationTime, frameDt);
			}
			updateSpotlights(simulationTime, sceneActive ? frameDt : 0, beatPulse);
			const beatScale = 1 + beatPulse * 0.03;
			const moduleBeatScale = 1 + beatPulse * 0.08;

			// Медленное вращение карусели модулей с короткими плавными разгонами,
			// покачивание и пульс карточек модулей; видеокарточки не пульсируют.
			if (sceneActive) {
				const boost = carouselBoostAt(simulationTime);
				carouselAngle += frameDt * (TAU / CFG.carouselSeconds) * (1 + (CFG.carouselBoostMultiplier - 1) * boost);
				carouselGroup.rotation.y = carouselAngle;
				for (let i = 0; i < cardEntries.length; i++) {
					const entry = cardEntries[i];
					entry.object.position.y =
						entry.baseY + Math.sin((simulationTime * TAU) / CFG.cardBobSeconds + entry.phase) * CFG.cardBobAmplitude;
					updateCardFlip(entry);
					if (entry.isClip) {
						updateClipCardReveal(entry, revealElapsed);
					} else {
						entry.object.scale.setScalar(moduleBeatScale);
						if (entry.edgeMaterial) {
							entry.edgeMaterial.emissiveIntensity = entry.baseEdgeIntensity + beatPulse * 1.2;
						}
					}
				}
			}

			// Лёгкое «дыхание» надписи в такт клипу.
			letterMesh.scale.setScalar(beatScale);

			// Временный индикатор угла поворота сцены (обновляется 10 раз в секунду).
			sceneAngleElapsed += frameDt;
			if (sceneAngleElapsed >= 0.1) {
				sceneAngleElapsed = 0;
				if (sceneAngleValue) {
					const sceneAngle = orbit.autoAngle + orbit.yaw;
					const degrees = ((((sceneAngle * 180) / Math.PI) % 360) + 360) % 360;
					const label = degrees.toFixed(1).padStart(5, '0') + '°';
					if (sceneAngleValue.textContent !== label) {
						sceneAngleValue.textContent = label;
					}
				}
			}

			updateClipBackFrame(timestamp);
			renderer.render(scene, camera);

			if (!firstRenderDone) {
				firstRenderDone = true;
				stage.classList.add('is-ready');
			}

			if (
				!startScreenReady &&
				firstRenderDone &&
				intro.elapsed >= intro.revealStart &&
				mediaAssetsLoaded &&
				(!window.SnowClip || typeof window.SnowClip.isReady !== 'function' || window.SnowClip.isReady())
			) {
				startScreenReady = true;
				if (startButton) startButton.disabled = false;
				stage.classList.add('is-start-ready');
			}
		}

		// Карта теней обновляется каждый кадр: свет движется вместе с камерой,
		// а буквы и ёлочки отбрасывают подвижные тени.
		renderer.shadowMap.autoUpdate = true;

		// Заранее собираем шейдеры скрытых карточек, чтобы их появление
		// не вызывало провал FPS.
		try {
			renderer.compile(scene, camera);
		} catch (error) {
			console.warn('Не удалось предварительно собрать шейдеры сцены:', error);
		}

		// Разрешаем показ стартовой кнопки только после загрузки всех
		// медиаресурсов. Ошибки декодирования не должны блокировать сцену:
		// trackMediaLoad() превращает их в завершённые задачи.
		Promise.all(mediaLoadPromises).then(function () {
			mediaAssetsLoaded = true;
		});

		requestAnimationFrame(animate);
	}

	/* ------------------------------------------------------------------ */
	/* Запуск                                                              */
	/* ------------------------------------------------------------------ */

	function start() {
		if (!stage || !canvas) return;

		if (!window.THREE) {
			showFallback('Не удалось загрузить Three.js. Проверьте, что папка vendor лежит рядом с index.html.');
			return;
		}
		if (!THREE.FontLoader || !THREE.TextGeometry) {
			showFallback('Не удалось загрузить модули Three.js для объёмного текста. Проверьте папку vendor.');
			return;
		}
		if (!window.HELVETIKER_BOLD_FONT) {
			showFallback('Не удалось загрузить шрифт для надписи. Проверьте файл vendor/font-data.js.');
			return;
		}
		if (!window.PTSANS_BOLD_FONT) {
			showFallback('Не удалось загрузить шрифт для подписи. Проверьте файл vendor/ptsans-bold-font.js.');
			return;
		}

		loadCardIcons(function (cardIcons) {
			loadChristmasModels(function (sleighModels) {
				loadMoonTexture(function (image) {
					try {
						init(cardIcons, sleighModels, image);
					} catch (error) {
						console.error('Сцена «С Новым Годом КОНСИСТ!» не запустилась:', error);
						showFallback(
							'Не получилось запустить 3D-сцену. Обновите страницу или откройте её в Chrome, Safari или Firefox с включённым WebGL.'
						);
					}
				});
			});
		});
	}

	renderEasterProgress();

	// Даём браузеру показать разметку и заставку перед тяжёлой инициализацией.
	window.setTimeout(start, 30);
})();
