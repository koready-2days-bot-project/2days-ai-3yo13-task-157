document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('orderForm');
  const msg = document.getElementById('msg');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const address = document.getElementById('address').value.trim();
      const note = document.getElementById('note').value.trim();
      if (!address) {
        msg.textContent = 'Please enter an address.';
        return;
      }
      localStorage.setItem('orderAddress', address);
      localStorage.setItem('orderNote', note);
      window.location.href = 'rider.html';
    });
  }

  const resultDiv = document.getElementById('result');
  if (resultDiv) {
    const storedAddress = localStorage.getItem('orderAddress') || '';
    const storedNote = localStorage.getItem('orderNote') || '';
    if (!storedAddress) {
      msg.textContent = '주소가 없습니다.';
      return;
    }
    fetch('data/B1_sample_addresses.json')
      .then(r => r.ok ? r.json() : Promise.reject('JSON not found'))
      .then(data => {
        const match = data.addresses.find(a => a.road_address_en && a.road_address_en.toLowerCase().includes(storedAddress.toLowerCase()));
        if (!match) {
          resultDiv.innerHTML = `<p>검색 결과가 없습니다.</p>`;
          return;
        }
        const korean = `
          <p><strong>주소 (도로명):</strong> ${match.road_address_ko}</p>
          <p><strong>주소 (지번):</strong> ${match.jibun_address_ko}</p>
          <p><strong>특이사항:</strong> ${storedNote || '없음'}</p>
        `;
        resultDiv.innerHTML = korean;
      })
      .catch(err => {
        resultDiv.innerHTML = `<p>데이터 로드 오류: ${err}</p>`;
      });
  }
});