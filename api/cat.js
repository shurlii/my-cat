// 고양이 MBTI API
// 사용: /api/cat?mbti=ENFP  →  어울리는 고양이를 JSON으로 돌려줘요
// 재미로 만든 분류예요. 털 색과 성격이 과학적으로 이어진다는 근거는 약해요.

const CATS = {
  cheese: { name: "치즈", color: "#ffb24d", personality: "느긋하고 친절한 먹보", description: "치즈 고양이는 느긋하고 친절하며 먹는 것을 좋아하는 경향이 있습니다." },
  siamese: { name: "샴", color: "#f6e6cf", personality: "수다쟁이 사교왕", description: "샴 고양이는 수다스럽고 사교적이며 사람을 잘 따르는 경향이 있습니다." },
  tuxedo: { name: "턱시도", color: "#34343f", personality: "단정해 보이는 장난꾸러기", description: "턱시도 고양이는 단정해 보이지만 장난기가 많고 엉뚱한 경향이 있습니다." },
  calico: { name: "삼색이", color: "#f3a23c", personality: "주관 뚜렷한 리더형 개성파", description: "삼색이는 주관이 뚜렷하고 개성이 강한 경향이 있습니다." },
  russianblue: { name: "러시안블루", color: "#8f9fb6", personality: "조용한 한 사람 바라기", description: "러시안블루는 조용하고 낯을 가리지만 한 사람에게 깊이 마음을 주는 경향이 있습니다." },
  black: { name: "검은 고양이", color: "#34343e", personality: "신비롭고 조용한 관찰자", description: "검은 고양이는 차분하고 신비로운 분위기로 조용히 주변을 관찰하는 경향이 있습니다." },
  mackerel: { name: "고등어", color: "#9aa4b0", personality: "눈치 빠르고 실속 있는 친구", description: "고등어 고양이는 눈치가 빠르고 실속 있게 행동하며 누구와도 잘 지내는 경향이 있습니다." },
  white: { name: "하얀 고양이", color: "#ffffff", personality: "순하고 감성적인 편안함", description: "하얀 고양이는 순하고 감성적이며 편안한 분위기를 가진 경향이 있습니다." },
};

const MBTI_TO_CAT = {
  ESFP: "cheese", ESFJ: "cheese",
  ENFP: "siamese", ENFJ: "siamese",
  ENTP: "tuxedo", ESTP: "tuxedo",
  ENTJ: "calico", ESTJ: "calico",
  INFJ: "russianblue", ISFJ: "russianblue",
  INTJ: "black", INTP: "black",
  ISTJ: "mackerel", ISTP: "mackerel",
  ISFP: "white", INFP: "white",
};

module.exports = function handler(req, res) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Access-Control-Allow-Origin", "*");

  const mbti = String((req.query && req.query.mbti) || "").trim().toUpperCase();
  const id = MBTI_TO_CAT[mbti];

  if (!id) {
    res.status(400).send(JSON.stringify({
      error: "mbti 값이 올바르지 않아요. 예: /api/cat?mbti=ENFP",
      allowed: Object.keys(MBTI_TO_CAT),
    }));
    return;
  }

  const cat = CATS[id];
  res.status(200).send(JSON.stringify({
    mbti,
    cat: id,
    name: cat.name,
    color: cat.color,
    personality: cat.personality,
    description: cat.description,
    note: "재미로 보는 결과예요",
  }));
};
