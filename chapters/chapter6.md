# 6장. Results의 구조 설계

많은 학생이 Results 섹션을 쓸 때 첫 번째 분석 결과부터 순서대로 적기 시작합니다. 그러나 좋은 Results는 전체 뼈대를 먼저 설계한 뒤 문장을 채워 넣는 방식으로 씁니다. 각 subsection의 순서를 논문 전체의 주제에 맞추어 배열하고 문단과 용어, 그림 번호가 한 흐름으로 맞물리게 잡아야 독자가 분석의 맥락을 놓치지 않습니다.

---

## Results의 역할과 데이터 중심 원칙

랩미팅에서 "그래서 몇 개 나왔어요?"라고 물어봤다고 합시다. 학생이 슬라이드를 서너 장 거슬러 올라가 어떤 데이터로 무슨 분석을 했는지 다시 설명합니다. 저는 그 분석을 왜 했는지도 알고 어떻게 했는지도 압니다. 지난주에 제가 해 보라고 했기 때문입니다. 몇 개 나왔는지 궁금할 뿐입니다. 논문을 읽는 사람은 지난주 우리 랩미팅에 오지 않았으니 저보다는 설명을 좀 더 해 주어야 합니다. 그래도 몇 개 나왔는지는 써 줘야 하지 않겠습니까?

### Results, Methods, Discussion의 역할 구분

Results를 쓰기 전에 Results, Methods, Discussion의 경계를 분명히 나눕니다. 표 6-1처럼 세 섹션은 각기 다른 질문에 답하며 Results는 오직 무엇을 발견했는지에 집중합니다.

**표 6-1. Methods, Results, Discussion의 역할과 서술 예시.**

| 섹션 | 핵심 질문 | 서술 예시 |
|---|---|---|
| Methods | 어떻게 했습니까? | We performed NMF clustering using proteomic, phosphoproteomic, and acetylproteomic data |
| Results | 무엇을 발견했습니까? | We identified five multiomics subtypes characterized by distinct molecular pathways |
| Discussion | 무엇을 의미합니까? | These subtypes have important implications for personalized treatment strategies |

한국인 NSCLC 환자의 proteogenomics 연구 논문([Song et al. 2024](https://doi.org/10.1038/s41467-024-54434-4))을 가지고 Results에 들어갈 문장을 만들어 봅시다. 분석 방법을 설명하는 데 그치면 이렇게 됩니다.

```
To establish comprehensive multiomics subtypes, we integrated proteomic,
phosphoproteomic, and acetylproteomic data and conducted non-negative matrix
factorization (NMF) clustering to identify multiomics subtypes.
```

이 문장은 대부분 Methods에 들어가야 할 내용입니다. "To establish", "we integrated", "we conducted" 같은 표현은 모두 분석 과정을 설명합니다. 반면 올바른 Results 문장은 발견 자체에 집중하고 분석 절차는 Methods에 맡깁니다.

```
We identified five multiomics subtypes: metabolic (Subtype 1), alveolar-like
(Subtype 2), proliferative (Subtype 3), hypoxic (Subtype 4), and immunogenic
(Subtype 5), characterized based on genetic mutations, clinical phenotypes,
and molecular pathways.
```

실제 학생들의 초고에도 이 경계가 무너진 경우가 많아 다음과 같은 코멘트를 자주 남깁니다.

> "이런 내용은 쓰지 않아도 되고요. 서브타입을 정의한 기준은 Methods에 넣으면 됩니다."

> "바로 이전 문장들도 많이 Methods 같아요 ~ 수정을 해주세요. NMF clustering을 어떻게 수행했는지가 아니라, 무엇을 발견했는지를 써야 합니다."

> "사용했던 multiomics 데이터를 Table S1으로 정리하기. 현재 산발적으로 언급했는데, 이걸 통합해서 넣으면 좋겠습니다. 그리고 Method에도 데이터 생성 과정을 기술해주세요."

### 발견 동사와 과정 동사의 선택

분석 도구의 사용법, parameter 설정, input과 output 형식은 모두 Methods 섹션에 적습니다. Results에서는 발견을 직접 드러내는 동사를 쓰고 수행 과정을 뜻하는 동사는 Methods로 분리합니다.

Results에서 발견을 서술할 때 쓰는 동사:
- 결과 제시: showed, demonstrated, revealed
- 관찰과 규명: observed, identified, found
- 구성과 포함: consisted of, comprised, included
- 차이와 변화: differed, increased, decreased

Methods에서 과정을 서술할 때 쓰는 동사:
- 분석 수행: performed, conducted, analyzed
- 구축과 개발: established, constructed, developed
- 최적화와 검증: optimized, benchmarked, validated
- 수집과 전처리: collected, generated, processed

---

## Results 섹션 구성과 연결

We next asked whether로 시작하는 문장을 저는 좋아합니다. 앞의 결과를 보고 궁금해진 게 있어서 후속 분석을 했다는 얘기입니다. 그런데 한참을 읽고 나서도 그 질문에 대한 답이 없고 또 We next asked whether가 나옵니다. 앞에서 물어본 건 어떻게 됐습니까? 학생에게 Results를 질문으로 끝내지 말고 예측한 결과가 어땠는지 수치와 함께 적어 달라고 코멘트를 남긴 적이 있습니다. 여러분이 쓴 Results에서 asked를 한번 검색해 봅시다. 어느 문장까지 읽어야 답이 나옵니까?

### 발견을 담은 섹션 제목

각 subsection 제목이 분석 이름만 나열하면 독자의 관심을 끌기 어렵습니다. "Subtype identification", "Immune cell analysis", "Survival analysis" 같은 평범한 제목을 넘겨 읽다 보면 무엇을 찾은 연구인지 제목만으로는 알 수 없습니다. [Song et al. 2024](https://doi.org/10.1038/s41467-024-54434-4)에서는 각 절의 제목 자체에 핵심 발견을 담았습니다.

- "A NSCLC subtype associated with poor prognosis and frequent metastasis"
- "Proteogenomic features underlying whole-genome doubling in NSCLC subtypes"
- "Multiomics profiling of neoantigens and immune clusters"

좋은 섹션 제목에는 세 가지 특징이 있습니다. 첫째, "A NSCLC subtype associated with poor prognosis"처럼 대상과 특징을 구체적으로 밝힙니다. 둘째, 분석에서 밝혀낸 실제 발견을 제목에 담습니다. 셋째, "A affects B"나 "A underlying B" 형태로 생물학적 연관성을 보여 주어 제목만 읽어도 무엇을 발견했는지 파악할 수 있게 만듭니다.

### 논문 제목과 각 섹션의 일관성

각 섹션은 논문의 중심 주제 아래 자연스럽게 이어져야 독자가 "왜 갑자기 이 이야기?"라는 의문을 품지 않습니다. 초고에서 흐름이 끊긴 학생에게 다음과 같은 코멘트를 남긴 적이 있습니다.

> "여기도 마찬가지인데, 논문의 제목도 'NSCLC subtypes'이고, 첫 섹션도 'Identification of subtypes'로 시작했는데요. 갑자기 2번째, 3번째 섹션에서 뜬금없이 일반적인 immune cell 분석을 이야기합니다. 심지어 이 내용은 이미 다른 연구들에서 다 나온 이야기들이고요. 우리가 논문을 투고하면, 에디터가 2번째 혹은 3번째 페이지까지 보고 '이 연구 이미 다 한거네. 왜 또 해?'라고 할거고, 바로 리젝될겁니다. 다른게 없어요. 저라면, 2,3번을 합치고 바로 'Subtype-specific immune landscape'라는 주제로 두번째 섹션을 시작합니다. 그래야 1번째에서 웅장하게 시작한 Subtypes 이야기가 이어지죠."

[Song et al. 2024](https://doi.org/10.1038/s41467-024-54434-4) 논문의 제목은 "Proteogenomic analysis reveals non-small cell lung cancer **subtypes** predicting chromosome instability, and tumor microenvironment"입니다. 이에 맞추어 Results의 여섯 개 절도 모두 "subtypes"라는 중심 주제를 일관되게 유지합니다. 첫 절에서 다섯 개 서브타입을 소개하고 이후 절들이 각 서브타입의 특성을 예후, 세포 구성, WGD, 면역 환경의 관점에서 차례로 풀어냅니다.

1. Identification of **subtypes** in NSCLC patients by multiomics
2. A NSCLC **subtype** associated with poor prognosis and frequent metastasis
3. Cellular landscape of the five **subtypes** of NSCLC
4. Proteogenomic features underlying whole-genome doubling in NSCLC **subtypes**
5. Heterogeneous immune landscapes in NSCLC
6. Multiomics profiling of neoantigens and immune clusters

### 섹션의 첫 문장과 독자 시선의 흐름 점검

각 섹션의 첫 문장은 지금 이 분석이 왜 필요한지를 밝히며 앞 절과 뒤 절을 이어 줍니다. 섹션 간 연결이 끊어진 원고에는 다음과 같은 피드백을 남겼습니다.

> "각 섹션명을 적었는데, 이 섹션들을 이어서 읽으면 전혀 내용이 이어지지 않습니다. 첫번째 섹션은 'NSCLC multiomics subtypes'라고 했는데요. 그러고 바로 뒷 섹션은 'Kinase activity in cancer'라고 되었어요. Kinase가 암에서 중요하다는걸 모르는 사람이 있나요? 전혀 연결이 안 돼요. 우리가 발견한 subtypes와 kinase의 관계를 설명해야죠. 저만 이해를 못하는건지요?"

[Song et al. 2024](https://doi.org/10.1038/s41467-024-54434-4)의 섹션 2와 섹션 3 첫 문장은 앞선 발견을 어떻게 다음 분석으로 잇는지 잘 보여 줍니다.

섹션 2의 첫 문장:
```
To replicate our subtype classification, we utilized multiomics or proteomics
data from 462 patients with NSCLC obtained from previous studies.
```

섹션 3의 첫 문장:
```
Exploring the tumor microenvironment is crucial for understanding the mechanisms
underlying cancer progression and for developing effective therapeutic strategies
to target not only cancer cells but also the surrounding microenvironment.
```

두 번째 절은 첫 번째 절에서 규명한 다섯 개 서브타입을 외부 462명 코호트에서 재현하겠다고 명확히 밝히며 시작합니다. 세 번째 절은 종양 미세환경을 보아야 하는 생물학적 이유를 제시하며 세포 구성 분석으로 넘어갑니다. 논문을 다 쓴 뒤에는 각 섹션의 제목만 순서대로 뽑아 독자의 시선으로 읽어 봅니다. "1. Multiomics subtype identification → 2. Kinase activity analysis → 3. Cell type analysis → 4. Survival analysis"처럼 나열하면 독자는 1절에서 서브타입을 이야기하다가 왜 갑자기 kinase로 넘어갔는지 이해하지 못합니다. 반면 그림 6-1처럼 [Song et al. 2024](https://doi.org/10.1038/s41467-024-54434-4)의 여섯 개 절을 나란히 놓고 보면 1절의 다섯 개 서브타입 소개에서 2절의 불량 예후 서브타입 집중 분석, 3절의 세포 특성, 4절의 증식성 서브타입 WGD 특징, 5~6절의 면역 환경과 신항원 분석까지 한 줄기로 이어지면서 각 절이 Fig. 1부터 Fig. 6까지 순서대로 대응합니다.

![종양 한 무리에서 나온 다섯 가닥이 Results 여섯 절을 끝까지 지나는 구성과 첫 절 뒤에서 가닥이 끊기는 구성을 비교한 그림](../assets/figures/ch06_fig01_five_strands.png)

**그림 6-1. 여섯 절을 지나는 다섯 유형.** (a) [Song et al. 2024](https://doi.org/10.1038/s41467-024-54434-4)의 Results입니다. 왼쪽의 점은 환자의 종양이고 색은 1절에서 나눈 Subtype 1~5입니다. 다섯 가닥이 6절까지 이어지며 절마다 Figure 하나가 대응합니다. 산호색 Subtype 4는 2절에서 굵어집니다. 이 절은 예후가 나쁜 유형을 집중해서 다룹니다. 위쪽 그림은 분석의 종류를 나타낸 약도입니다. (b) 1절의 다섯 유형이 다음 분석에 나오지 않는 예입니다. 회색 그래프는 유형과 관계없는 일반적인 분석입니다.

---

## 문단 구성의 원칙

한 문장에는 한 가지 얘기만 쓰라고 하고 한 문단에도 한 가지 얘기만 쓰라고 합니다. 그러면 한 문장 쓰고 엔터 치고 또 한 문장 쓰고 엔터 치면 되겠구나 싶습니다. 실은 그 한 가지 얘기를 하기 위해 문장이 몇 개 더 필요합니다. 특정 그룹에서만 관찰한 현상을 기술했다고 합시다. 다른 그룹과 차이가 얼마나 났는지, 다른 데이터에서도 같은 결과가 나왔는지 묻게 됩니다. 이 질문들에 답하다 보면 제법 긴 문단이 하나 나옵니다.

### 한 문단 한 아이디어 원칙

너무 짧은 문단은 대부분 앞뒤 문단과 합칠 수 있습니다. 실제 학생 초고에서도 문단이 잘게 쪼개져 있어 다음과 같이 되물은 적이 있습니다.

> "한가지 궁금한게 (manuscript 전반적으로), 문단이 짧은데요. 여기도 문장 2개가 한 문단이라... 특별한 이유가 있을지?"

논문의 Results에서 1~2문장으로 끝나는 문단은 논지가 끊어지기 쉽고 보통 하나의 발견이나 개념을 완결되게 설명하려면 3~6문장이 필요합니다. [Song et al. 2024](https://doi.org/10.1038/s41467-024-54434-4)의 두 인접 문단을 보면 각 문단이 하나의 완결된 발견을 담고 있습니다. 첫 번째 문단은 Subtype 4의 전반적인 인산화 특징과 kinase 활성을, 두 번째 문단은 특정 마커인 SLK(S347)에 대한 상세 분석과 외부 CPTAC 검증을 다룹니다.

```
[문단 1: Subtype 4의 인산화 특징 - 6문장]
To examine the molecular characteristics of Subtype 4, we extracted distinct
features (proteins, phosphorylation, or acetylation) of the subtypes in our
NMF clustering analysis. We found that the majority of NMF features present
in Subtype 4 were phosphorylated sites (96%, 178/186), indicating that
phospho-kinase interactions are a major signature. Therefore, we investigated
the kinase activity of this subtype using phosphoproteomic data. We found
significant enrichment of two kinases, CSNK2A1 (FDR = 2.3 × 10−7) and GSK3B
(FDR = 1.9 × 10−2), which are known to phosphorylate various proteins in
the PI3K-AKT signaling pathway, in Subtype 4 compared to other subtypes.
Upon evaluating the relationship between the activity and expression levels
of significant kinases (P < 0.05), we observed a moderate correlation.
Survival analysis based on feature expression showed that most of the
unfavorable prognostic factors were phosphorylated sites differentially
expressed in Subtype 4 (91%, 104/114).

[문단 2: SLK 인산화와 예후 - 5문장]
Notably, STE20-like serine/threonine-protein kinase at serine 347 (SLK (S347)),
a protein phosphorylated by CSNK2A1, was significantly upregulated in Subtype 4
(adjusted P = 8.0 × 10−3) and associated with unfavorable prognostic features
(P = 3.0 × 10−6). In the combined CPTAC dataset, we also found increased
phosphorylation of SLK (S347) in Subtype 4 and poor survival outcomes. SLK
mediates apoptosis downstream of the ErbB2 and PI3K pathways and is activated
in a CSNK2A1-dependent manner. Recent studies have reported that high SLK
expression is associated with reduced overall survival in HER2-positive patients
and in glioma. Collectively, these results suggest that SLK participates in
tumor progression and could be a key marker specific to Subtype 4.
```

### Topic Sentence로 여는 문단 구조

각 문단의 첫 문장(topic sentence)에 그 문단의 핵심을 담아 두면 독자는 첫 문장만 훑고도 절 전체의 전개 순서를 파악할 수 있습니다. [Song et al. 2024](https://doi.org/10.1038/s41467-024-54434-4)의 "A NSCLC subtype associated with poor prognosis" 절에서 각 문단의 첫 문장만 뽑아 보면 Subtype 4의 분자적 특징 → SLK 마커 → LRRFIP1 마커 → HIF-1 및 PI3K-AKT 신호전달 경로 → 생존율 평가로 분석이 단계적으로 진행되었음이 한눈에 드러납니다.

```
Paragraph 1: To examine the molecular characteristics of Subtype 4, we extracted distinct features...
Paragraph 2: Notably, STE20-like serine/threonine-protein kinase at serine 347 (SLK (S347))...
Paragraph 3: Furthermore, Subtype 4 showed a significant upregulation of leucine-rich repeat...
Paragraph 4: Subtype 4 included numerous prognostic features in the HIF-1 and PI3K-AKT signaling pathways...
Paragraph 5: We evaluated the clinical significance of Subtype 4 according to the survival rates...
```

<iframe src="../assets/animations/ch06-results-separation-sync.html" title="애니메이션 6-1. Results 과정 문장 분리, 문단 재배치와 Figure 번호 동기화" loading="lazy" style="display:block;width:100%;height:569px;margin:1.5em 0 1em;border:0">

![애니메이션 6-1. Results 과정 문장 분리, 문단 재배치와 Figure 번호 동기화](../assets/animations/ch06-results-separation-sync.png)

</iframe>

분석 순서대로 섞여 적은 초안에서는 먼저 `performed`와 `processed` 같은 과정 서술을 `Methods` 시트로 분리해 `Results`에 발견만 남깁니다. 이어 각 문단의 첫 문장(Topic Sentence)을 차례로 훑어 논리 도약을 잡아내고 서브타입 중심 순서로 문단 카드를 재배치하면 연결된 Figure 카드와 본문 인용 번호도 `Fig. 1`부터 `Fig. 4`까지 1:1로 함께 정렬됩니다.

---

## 용어 사용의 정확성과 일관성

영어로 글을 쓸 때 같은 단어를 반복하지 말라고 배운 학생들이 있습니다. 같은 문장에서 같은 단어가 두 번 나오면 신경이 쓰이니 두 번째 단어를 비슷한 뜻의 단어로 바꿔 놓습니다. 그래서 첫 문장에 sample이라고 썼다가 두 번째 문장에 patient라고 썼다고 합시다. 환자 한 명에게서 암 조직과 정상 조직을 하나씩 얻었으면 sample은 두 개고 patient는 한 명입니다(그림 6-2). 동의어 사전을 아무리 뒤져 봐야 이 둘이 같아지지는 않습니다.

![환자 한 명의 폐에서 암 조직과 정상 조직을 하나씩 얻어 튜브 두 개에 나눠 담는 그림](../assets/figures/ch06_fig02_sample_or_patient.png)

**그림 6-2. 환자 한 명에게서 얻은 시료 두 개.** 폐의 산호색 부위에서 암 조직을, 흰 원 부위에서 정상 조직을 하나씩 얻었습니다. 이때 patient는 1명이고 sample은 2개입니다. 폐는 예로 골랐습니다.

### 유사 개념의 명확한 구분

비슷해 보이는 용어라도 과학적 의미가 다르면 엄격하게 구분해서 씁니다. 학생 원고에서 오믹스 계층과 분석 범위가 뒤섞여 있을 때 다음과 같은 코멘트를 남겼습니다.

> "이건 불필요한 설명이에요. 단순하게 proteomics를 보겠다는게 아니라 마치 phosphoproteomics만 보겠다는 의도 같구요. 그러면 이 섹션의 첫 부분에는 왜 phosphoproteomics가 중요한지 설명이 나와야하는거죠."

> "그리고 나서 global proteome을 보고, 마지막으로 acetylome을 보겠다고 하고, PTM 분석을 들어가면 됩니다. 각각의 역할이 다르니까요."

[Song et al. 2024](https://doi.org/10.1038/s41467-024-54434-4)에서도 헷갈리기 쉬운 종양 면역 개념을 분명히 구별합니다. Somatic mutation에서 유래한 종양 특이적 항원은 **Neoantigen**으로, 비코딩 혹은 비주석 전사체에서 유래한 MHC class I 결합 펩타이드는 **Cryptic MAP**으로 나누어 정의하고 분석 결과를 보고합니다.

```
We inferred 85,430 neoantigen candidates and 775 cryptic MAPs and annotated
the origin of the cryptic MAPs based on the matched transcripts. Interestingly,
only confirmed cryptic MAPs showed a strong positive correlation with improved
survival, although the number of cryptic MAPs was notably low across patients.
```

면역 클러스터 역시 면역세포가 풍부한 뜨거운 종양은 **HTE(hot-tumor-enriched)**, 면역세포가 적은 차가운 종양은 **CTE(cold-tumor-enriched)**로 구분해 논문 전체에서 혼동이 생기지 않게 유지합니다.

### 용어 일관성과 독자의 인지적 색인

논문은 독자의 머릿속에 핵심 개념을 체계적으로 심어 주는 글입니다. 논문을 읽는 독자는 마치 제품 브로셔를 보듯 핵심 용어를 따라가며 전체 내용을 이해하고 같은 용어가 나올 때마다 앞에서 읽은 정의와 맥락을 즉시 떠올립니다. 이러한 기억 연결 고리를 **인지적 색인(cognitive index)**이라고 부를 수 있습니다. [Song et al. 2024](https://doi.org/10.1038/s41467-024-54434-4)는 Abstract에서 "...reveals five molecular subtypes", Introduction에서 "...to define the molecular subtypes of NSCLC", Results 1~3절에서 각각 "Identification of subtypes", "A NSCLC subtype associated with poor prognosis", "Cellular landscape of the five subtypes", Discussion에서 "...the five NSCLC subtypes enriched for WGD, oncogenes..."로 일관된 명칭을 유지해 독자가 "subtypes"라는 단어만 보아도 다섯 개 그룹을 바로 떠올리게 만듭니다. 독자의 머릿속 색인을 형성하려면 핵심 용어를 Results 첫 절에서 명확히 정의해야 합니다. [Song et al. 2024](https://doi.org/10.1038/s41467-024-54434-4)의 첫 Results 절에 나온 아래 문장은 논문 전체의 기준점을 잡아 주며 독자는 이후 "Subtype 3"을 만날 때마다 "proliferative한 그 그룹"을 자연스럽게 연상합니다.

```
We identified five multiomics subtypes: metabolic (Subtype 1), alveolar-like
(Subtype 2), proliferative (Subtype 3), hypoxic (Subtype 4), and immunogenic
(Subtype 5), characterized based on genetic mutations, clinical phenotypes,
and molecular pathways.
```

반대로 첫 절에서는 "multiomics subtypes", 중간 절에서는 "molecular clusters", 마지막 절에서는 "patient groups"처럼 같은 대상을 다르게 부르면 독자는 "이게 같은 그룹인가, 다른 그룹인가?"를 확인하려고 계속 앞 페이지로 되돌아가야 합니다. 그림 6-3처럼 용어가 일관되면 논문 전체가 하나의 색인으로 묶이지만 명칭이 흔들리는 순간 독자의 인지적 부담이 커집니다. 원고를 마친 뒤에는 핵심 개념의 명칭이 본문 전체에서 동일한지, 한 번 정의한 약어를 끝까지 유지했는지, Figure legend와 Supplementary Material에도 똑같은 용어를 썼는지를 함께 점검합니다.

![초록부터 보충자료까지 같은 높이에 황색 찾아보기 탭이 붙은 원고와 절마다 탭의 색과 높이가 다른 원고를 비교한 그림](../assets/figures/ch06_fig03_index_tabs.png)

**그림 6-3. 같은 용어로 붙인 찾아보기 탭.** (a) 초록부터 Supplementary Material까지 subtypes라는 이름의 황색 탭이 같은 높이에 있습니다. 독자는 탭만 보고 다섯 그룹을 떠올립니다. (b) 같은 대상을 절마다 다르게 부르면 탭의 색과 높이가 달라집니다. 산호색 점선 화살표는 같은 그룹인지 확인하려고 앞 절로 돌아가는 독자의 시선입니다.

### 논문 전체의 용어 통일

사소해 보이는 표기 차이도 한 논문 안에서 섞이면 독자가 혼란을 겪습니다. Fig와 Figure를 혼용하거나 측정한 데이터에 맞지 않는 subtype 명칭을 섞어 쓰는 실수가 초고에서 자주 나옵니다.

> "Fig도 쓰는 것도 있고 Figure로 쓰는것도 있는데, 통일을 시켜주면 좋겠습니다."

> "바로 아래 문단에는 'molecular subtype'이라는 표현을 썼고, 여기는 그냥 'subtype'인데, 통일을 하면 좋겠습니다."

> "저는 molecular subtype은 아닌것 같아요. 왜냐면, RNA, protein expression을 측정한건 아니니까요. 그래서 genomic subtype이라는 표현을 쓰는게 좋을것 같아요."

[Song et al. 2024](https://doi.org/10.1038/s41467-024-54434-4)에서는 한 번 정의한 용어와 약어를 논문 끝까지 그대로 유지합니다. 다섯 개 군집은 multiomics subtypes(Subtype 1–5), 유전체 배가는 WGD(whole genome doubling), 종양 변이 burden은 TMB(tumor mutational burden), 면역 클러스터는 HTE와 CTE(hot/cold-tumor-enriched)로 고정해 전 구간의 표기를 통일했습니다.

---

## Figure와 Table의 효과적 배치

학생이 Results를 읽어 주고 저는 피겨를 보면서 듣는다고 해 봅시다. "이 그룹에서 유의하게 높았습니다." 여기까지는 좋습니다. "어디요?"라고 물으니 학생이 제 모니터에 손가락을 대고 짚어 줍니다. 아, 여기... 논문 읽는 사람마다 여러분이 일일이 찾아가서 손가락으로 짚어 줄 수는 없지 않습니까? 피겨가 여럿이고 한 피겨에 패널이 대여섯 개씩 붙어 있으면 어디를 보라는 것인지 본문에 적어 주어야 합니다.

### 본문 내 구체적 인용 방식

Figure나 Table을 본문에서 언급할 때는 "Results are shown in Figure 2."처럼 번호만 던지지 않고 핵심 발견과 구체적인 통계 수치를 함께 제시합니다. [Song et al. 2024](https://doi.org/10.1038/s41467-024-54434-4)의 아래 문장은 구체적인 숫자와 통계값을 본문에 직접 적고 Figure를 시각적 근거로 연결합니다.

```
We found significant enrichment of two kinases, CSNK2A1 (FDR = 2.3 × 10−7)
and GSK3B (FDR = 1.9 × 10−2), which are known to phosphorylate various
proteins in the PI3K-AKT signaling pathway, in Subtype 4 compared to other
subtypes (Fig. 2d, Supplementary Fig. 2d and Supplementary Data 2c).
```

### 등장 순서에 맞춘 번호 배치

당연하게도 Figure와 Table은 본문에 등장하는 순서대로 번호를 매깁니다. Figure 1A, 1B, 1C 순서로 언급하다가 갑자기 Figure 3을 먼저 부르면 독자가 그림을 찾아 헤맵니다. 논문을 쓰다 보면 분석 순서가 자주 바뀌는데 그에 맞추어 그림 번호도 부지런히 고쳐 두어야 합니다. 동숲에서 꽃밭에 물을 주듯.. 매일 매일 모닝커피와 함께 부지런히 확인합니다. [Song et al. 2024](https://doi.org/10.1038/s41467-024-54434-4)의 Figure 배치를 보면 Results 1절부터 6절까지 메인 그림이 한 번도 역전되지 않고 순서대로 배치되어 있습니다.

```
Results 섹션 1: Fig. 1a, 1b, 1c, 1d, 1e (Subtype identification)
Results 섹션 2: Fig. 2a, 2b, 2c, 2d, 2e, 2f, 2g, 2h, 2i, 2j (Subtype 4 특성)
Results 섹션 3: Fig. 3a, 3b-m (Cellular landscape)
Results 섹션 4: Fig. 4a-i (WGD features)
Results 섹션 5: Fig. 5a-g (Immune landscape)
Results 섹션 6: Fig. 6a-g (Neoantigens)
```

### Figure와 본문 서술의 일치

본문에서 설명한 내용은 해당 Figure에서 시각적으로 바로 확인할 수 있어야 합니다. 본문 서술과 히트맵의 표시 항목이 어긋난 학생 원고에 다음과 같이 코멘트했습니다.

> "히트맵하고 이 부분의 서술이 매칭이 안됩니다. 여기서는 GO 결과 같은게 들어간 것 같은데 (제가 이해한게 맞다면), 그런 부분이 히트맵에 표시가 되어야 할 것 같아요."

Main Figure와 Supplementary Figure의 구분과 표기 역시 투고 저널의 규정을 먼저 확인해 맞춥니다.

> "투고하려는 논문 사이트에서 author guideline 확인해주세요. Supplementary Figure 라고 쓰는지 Figure S 라고 쓰는지 확인을 해주세요."

일반적으로 Main Figure에는 논문의 핵심 발견을 배치하고 Supplementary Figure에는 보조 데이터, 검증 실험, 추가 분석 결과를 넣습니다. [Song et al. 2024](https://doi.org/10.1038/s41467-024-54434-4)에서도 Main Figures(1–6)에 서브타입 정의, 예후 분석, 세포 특성, WGD, 면역 환경, 신항원을 배치했고 Supplementary Figures에는 TMB 분포, 추가 kinase 분석, 검증 코호트 결과를 정리했습니다.

---

## 저널별 요구사항 확인

저널마다 고유한 Author guideline이 있으므로 투고 전에 반드시 규정을 직접 확인합니다. Results 섹션의 길이 제한, Main Figure와 Table 개수 상한, Supplementary Material의 파일 형식과 명칭 규칙, 인용 스타일, 약어 사용 규칙을 사전에 맞추어 두면 투고 직전에 원고를 대대적으로 고치는 수고를 덜 수 있습니다.
