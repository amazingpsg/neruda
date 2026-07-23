const playBtn = document.getElementById('play-btn');
const stanzas = document.querySelectorAll('.stanza');
const endMessage = document.getElementById('end-message');

let currentStanzaIndex = 0;
let currentAudio = null;
let isPlaying = false;

playBtn.addEventListener('click', () => {
    if (isPlaying) return;
    isPlaying = true;
    
    // 버튼 숨기기
    playBtn.style.opacity = '0';
    setTimeout(() => { playBtn.style.display = 'none'; }, 500);
    
    // 0.5초 뒤 낭독 시작
    setTimeout(playNextStanza, 500);
});

function playNextStanza() {
    if (currentStanzaIndex >= stanzas.length) {
        // 모든 시 낭송이 끝남
        endMessage.classList.remove('hidden');
        setTimeout(() => { endMessage.style.opacity = '1'; }, 100);
        return;
    }
    
    // 이전 구절 하이라이트 해제
    if (currentStanzaIndex > 0) {
        stanzas[currentStanzaIndex - 1].classList.remove('highlight');
    }
    
    // 현재 구절 하이라이트 켜기
    const currentStanza = stanzas[currentStanzaIndex];
    currentStanza.classList.add('highlight');
    
    // PC 환경에서는 스크롤을 부드럽게 맞춤 (모바일은 absolute라 영향 없음)
    if (window.innerWidth > 768) {
        currentStanza.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    
    // 미리 녹음된 MP3 오디오 파일 재생
    const audioPath = `${currentStanzaIndex}.mp3`;
    currentAudio = new Audio(audioPath);
    
    currentAudio.addEventListener('ended', () => {
        currentStanzaIndex++;
        // 약간의 여운(0.8초) 뒤 다음 구절
        setTimeout(playNextStanza, 800);
    });
    
    currentAudio.play().catch(e => {
        console.error("Audio play failed:", e);
        // 오디오 실패 시 4초 후 강제 다음 구절 (텍스트 길이 대략 4초라 가정)
        setTimeout(() => {
            currentStanzaIndex++;
            playNextStanza();
        }, 4000);
    });
}
