# Structural Estimation learning portal

Open [the portal](../index.html) directly from disk or through a static server. It shares the learning courses' base and dark-theme styles, offers English and Chinese, and saves the language and theme selection in the browser.

Keep `Structural_Estimation_in_Microeconomics` and `Structural_Estimation_in_Macroeconomics` beside each other. Course and book locations are defined in [catalog.js](catalog.js); the links contain no machine-specific absolute paths. Both course entry points accept the portal's language and theme selection. Their existing controls continue to work, and a reload preserves a selection changed inside a course.

[course-preferences.js](course-preferences.js) is loaded before the macro course starts. An identical copy is installed as `interactive_html/js/portal-preferences.js` in the microeconomics project and loaded from its HTML entry point. This small bridge passes preferences to each course's existing storage keys. It leaves the course content and study records to the course itself.

The centred footer uses the same Jiacheng Zheng credit and contact link as the two courses. Python resources, manuscript readers, and textbook links in the existing course websites remain available.
