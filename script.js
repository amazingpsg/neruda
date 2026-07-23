const playBtn = document.getElementById('play-btn');
const stanzas = document.querySelectorAll('.stanza');
const endMessage = document.getElementById('end-message');

let currentStanzaIndex = 0;
let isPlaying = false;

// 모바일 자동재생 정책을 우회하기 위해 단일 Audio 객체를 생성하여 재사용합니다.
const audioElement = new Audio();

// 낭독이 끝나면 다음 구절로 넘어가는 이벤트 리스너 (처음 한 번만 등록)
audioElement.addEventListener('ended', () => {
    currentStanzaIndex++;
    // 약간의 여운(0.8초) 뒤 다음 구절
    setTimeout(playNextStanza, 800);
});

playBtn.addEventListener('click', () => {
    if (isPlaying) return;
    isPlaying = true;
    
    // 버튼 숨기기
    playBtn.style.opacity = '0';
    setTimeout(() => { playBtn.style.display = 'none'; }, 500);
    
    // 모바일 브라우저 정책(Autoplay)을 통과하기 위해,
    // 반드시 사용자가 버튼을 '클릭'한 이 함수 내에서 즉시 첫 번째 play()가 호출되어야 합니다.
    playNextStanza();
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
    
    // 동일한 오디오 객체의 주소(src)만 바꿔치기하여 재생
    audioElement.src = `${currentStanzaIndex}.mp3`;
    
    audioElement.play().catch(e => {
        console.error("Audio play failed:", e);
        // 오디오 실패 시 4초 후 강제 다음 구절 (텍스트 길이 대략 4초라 가정)
        setTimeout(() => {
            currentStanzaIndex++;
            playNextStanza();
        }, 4000);
    });
}
