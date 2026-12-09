(async function () {
        const tbody = document.getElementById("ranking-body");
        const endpoints = [
            "https://portwatch-vi.xyz/tracker.json",
            "https://api.allorigins.win/raw?url=" + encodeURIComponent("https://portwatch-vi.xyz/tracker.json")
        ];

        for (const url of endpoints) {
            try {
                const res = await fetch(url, { cache: "no-store" });
                if (!res.ok) continue;
                const data = await res.json();
                const list = Array.isArray(data) ? data : (data.builds || data.projects || data.leaderboard || []);
                if (!Array.isArray(list) || list.length === 0) continue;

                const rows = list.slice(0, 10).map((item, idx) => {
                    const name = item.name || item.title || item.repo || "Projekt";
                    const score = item.score ?? item.progress ?? "-";
                    const fps = item.fps ?? item.framerate ?? "-";
                    return `<tr><td>${idx + 1}</td><td>${name}</td><td>${score}</td><td>${fps}</td></tr>`;
                }).join("");

                tbody.innerHTML = rows;
                break;
            } catch (e) {}
        }
    })();