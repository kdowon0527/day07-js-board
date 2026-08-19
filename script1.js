// index1.html의 titleInput라는 id가 지정된 태그를 변수에 저장한다.
const titleInput = document.getElementById("titleInput");
// index1.html의 addBtn라는 id가 지정된 태그를 변수에 저장한다.
const addBtn = document.getElementById("addBtn");
// index1.html의 postList라는 id가 지정된 태그를 변수에 저장한다.
const postList = document.getElementById("postList");

// id에 대한 값과, title에 대한 값을 각각의 JSON형태로 저장한 
// 리스트(배열) posts변수에 저장한다.
const posts = [
  { id: 1, title: "첫 번째 게시글입니다" },
  { id: 2, title: "미니 게시판 만들기" },
  { id: 3, title: "세 번째 게시글입니다" },
];

// 함수의 선언부
// 사용자 정의 함수 renderPosts() 정의
function renderPosts() {
  // postList라는 목록 태그를 비운다.
  postList.innerHTML = "";

  // posts변수의 데이터 개수만큼, li태그를 만들고,
  // li태그에 posts에 저장된 title 데이터를 작성하고,
  // postList에 위와 같이 작성된 li태그를 추가한다.
  posts.forEach((post) => {
    // <li></li> -> 3번 반복
    const li = document.createElement("li");
    // 반복문의 첫번째 반복 - <li>첫 번째 게시글입니다.</li>
    // 반복문의 두번째 반복 - <li>미니 게시판 만들기</li>
    // 반복문의 세번째 반복 - <li>세 번째 게시글입니다.</li>
    li.textContent = post.title;

    // 게시글 옆에 붙일 삭제 버튼을 만든다.
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "삭제";
    deleteBtn.className = "delete-btn";

    // 삭제 버튼 클릭 시, 정말 삭제할지 confirm으로 한 번 물어보고
    // 예(확인)를 누른 경우에만 posts배열에서 제거한 뒤 화면을 다시 그린다.
    deleteBtn.addEventListener("click", () => {
      const isConfirmed = confirm("게시글을 삭제하시겠습니까?");
      if (!isConfirmed) {
        return;
      }

      const index = posts.findIndex((p) => p.id === post.id);
      posts.splice(index, 1);
      renderPosts();
    });

    // li태그 안에 삭제 버튼을 추가한다.
    li.appendChild(deleteBtn);

    // 위에서 만든 li태그와 그 내용을
    // postList라는 순서가 없는 목록에 항목을 추가한다.
    postList.appendChild(li);
  });
}

// addBtn 클릭 시 실행되는 이벤트 핸들러
addBtn.addEventListener("click", () =>{
    // 입력창의 값에서 앞뒤 공백을 제거한다
    const newTitle = titleInput.value.trim();

    // 입력값이 빈 문자열이면 안내 메시지를 띄우고 함수를 종료한다.
    if (newTitle === ""){
      alert("제목을 입력해주세요");
      return;
    }

    // 입력값이 5글자 미만이면 안내 메시지를 띄우고 함수를 종료한다.
    if (newTitle.length < 5){
      alert("제목을 5글자 이상 입력해주세요");
      return;
    }

    // 기존 posts 중 가장 큰 id값에 1을 더해서 새 id를 만든다.
    // posts가 비어있으면 1을 사용한다.
    const newId =
      posts.length === 0 ? 1 : Math.max(...posts.map((post) =>
      post.id)) + 1;

    // 새 게시글 객체를 posts 배열에 추가한다.
    posts.push({ id : newId, title : newTitle });

    // 변경된 posts 배열을 화면에 다시 출력한다.
    renderPosts();

    // 입력창을 빈 칸으로 초기화한다.
    titleInput.value = "";
});

// 함수의 실행부
// 이전까지의 함수 실행부들은 addEventLister에 의해서 전제조건이 만들어져있지만,
// 아래의 renderPosts()함수는 어떠한 전제 조건없이 실행부 코드만 존재한다.
// 따라서 HTML페이지가 실행되어 해당 script.js파일이 호출된다면, 그 즉시 아래의 함수가 실행된다.
renderPosts();
