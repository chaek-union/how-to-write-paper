# 6장. Methods 작성의 기본 구조

Methods 섹션은 논문에서 가장 '기계적'으로 쓸 수 있는 부분이다. 여러분이 실제로 수행한 실험과 분석 절차를 정확하고 빠짐없이 기록하는 공간이므로 처음 논문을 쓰는 학생들에게는 Methods부터 쓰라고 권한다. 다른 논문에서 비슷한 분석 방법을 찾아 문장 구조를 참고하고 여러분의 연구에 맞게 숫자와 파라미터만 바꾸면 되니, 일종의 튜토리얼 단계라고 생각하면 된다. 다만 Methods가 부실하면 독자가 결과를 재현할 수 없고 reviewer가 분석의 타당성을 검증할 수 없어 논문 전체의 신뢰도가 무너진다. 연구 설계와 시료 생산, QC, 정렬과 variant calling, 통계 모델링, 기능 분석, 코드와 데이터 가용성까지 일곱 단계의 필수 항목을 빠짐없이 기록해 두어야 재현 가능한 Methods가 완성된다.

---

## 연구 설계와 환자 모집

Methods의 첫 절은 연구 목적, 코호트 구성, 윤리 승인으로 시작한다. IRB 승인 번호와 날짜, 동의서 취득 방식은 연구의 윤리적 정당성을 뒷받침하는 필수 요소이므로 빠뜨리지 않는다. 이어서 **포함, 제외 기준**을 구체적으로 적는다. "자폐 스펙트럼 장애 환자를 모집했다"고만 적으면 재현이 어렵고 사용한 진단 기준, 연령 범위, 다른 공존 질환의 포함과 제외 여부를 구체적으로 밝혀야 한다. 분석에 직접 쓰는 **임상 변수 정의**(나이, 성별, 진단, 병기, 인지 평가 점수 등)는 임상팀으로부터 미리 표준화된 형태로 정리해 두면 나중에 "이 환자 병기가 뭐였지?" 하고 찾아 헤매는 일을 막을 수 있다.

```
This study included 512 individuals diagnosed with autism spectrum disorder and
325 unaffected controls recruited under IRB approval (protocol #2020-0567).
Written informed consent was obtained from all participants or legal guardians.
Clinical characteristics such as age, sex, diagnostic category, and cognitive
assessment scores were obtained from medical records (Table S1).
```

이 예시에는 샘플 수(512 cases, 325 controls), IRB 번호(#2020-0567), 동의서 취득 방식(written informed consent), 수집한 임상 변수(age, sex, diagnostic category, cognitive scores), 출처(medical records), 상세 부록(Table S1)이 빠짐없이 들어가 있다.

---

## 시료 수집과 데이터 생산

대부분의 오믹스 연구에서는 혈액, 조직, 세포 같은 생물학적 시료로부터 DNA, RNA, 단백질을 추출한다. 이 절에서는 **데이터 종류, 생산 기관, 품질 지표**를 중심으로 간결하게 쓴다. 시료 채취 방법은 어떤 튜브(EDTA, heparin)에 담아 어떤 온도(−80°C, −20°C)에서 보관했는지 정도로 요약한다. 데이터 생산 절차에는 시퀀싱 플랫폼(Illumina NovaSeq, PacBio 등), read 길이(2×150 bp, 2×100 bp), 평균 커버리지(30×, 50×), 사용한 키트의 회사명과 제품명을 적는다. 여기에 Q30(quality score 30 이상인 read의 비율), read depth, mapping rate 같은 기본 품질 지표를 함께 보고한다.

```
Peripheral blood samples were collected in EDTA tubes and stored at −80°C.
Genomic DNA was extracted using QIAamp DNA Mini Kit (QIAGEN) and sequenced on
Illumina NovaSeq 6000 (2×150 bp). Mean coverage was 30× with Q30 ≥ 85%.
```

실험 노트처럼 "DNA를 추출하고 농도를 측정하고 희석하고..."를 모두 적지 않고 핵심 장비와 품질 지표를 압축해 몇 문장으로 정리한다.

---

## 데이터 품질관리(QC)

QC가 부실하면 그 뒤의 모든 분석이 무의미해지므로 오믹스 논문에서는 데이터 생성 직후 수행한 QC를 별도의 절로 다룬다. 데이터 유형별로 점검하는 주요 QC 항목을 표 6-1에 정리했다.

**표 6-1. 오믹스 데이터 유형별 주요 품질관리(QC) 점검 항목.**

| 구분 | 주요 QC 항목 | 확인 내용 |
|---|---|---|
| WGS/WES QC | Contamination (FREEMIX), Call rate, Depth, Duplicates, Sex concordance | 시료 오염도, genotype 결정 비율, 평균 커버리지, 중복 read 비율, 유전적 성별과 보고 성별 일치 여부 |
| RNA-seq QC | RIN, Mapping rate, %rRNA, Gene detection 수 | RNA Integrity Number, 참조 유전체 정렬 비율, ribosomal RNA 오염도, 발현 검출 유전자 수 |
| 샘플 수준 QC | Ancestry, Kinship, Phenotype consistency | PCA 기반 유전적 ancestry 확인, 예상치 못한 혈연 관계 제거, 임상 데이터와 유전 데이터 일치 여부 |

본문에는 "품질이 낮은 샘플을 제거했다"고만 쓰지 않고 **QC 기준과 제외된 샘플 수**를 숫자로 적는다.

```
Samples with mean coverage <20× or contamination (FREEMIX) >0.05 were excluded.
RNA libraries with RIN <6.0 or mapping rate <80% were also removed. After QC,
174 WGS and 169 RNA-seq samples remained for downstream analysis.
```

이 문단은 WGS 기준(coverage <20×, FREEMIX >0.05), RNA-seq 기준(RIN <6.0, mapping rate <80%), QC 통과 후 남은 샘플 수(174 WGS, 169 RNA-seq)를 구체적으로 보여 준다.

<iframe src="../assets/animations/ch06-methods-qc-filter-log.html" title="애니메이션 6-1. QC와 정렬 필터 통과 과정의 실시간 Methods 기록" loading="lazy" style="display:block;width:100%;height:569px;margin:1.5em 0 1em;border:0">

![애니메이션 6-1. QC와 정렬 필터 통과 과정의 실시간 Methods 기록](../assets/animations/ch06-methods-qc-filter-log.png)

</iframe>

WGS와 RNA-seq 시료 카드가 1차 QC 관문과 2차 정렬 및 variant calling 필터를 지날 때 기준 미달 시료는 제외 트레이로 떨어지고 정확한 임계값과 통과 시료 수(`174 WGS`, `169 RNA-seq`), `GRCh38`, 소프트웨어 버전, `Nextflow`와 `Zenodo`, `dbGaP` 정보가 `Methods` 문서에 실시간으로 기록된다. 모호한 한 줄 기록은 재현할 수 없지만 기준과 버전을 남긴 `Methods`는 누구나 동일하게 재현할 수 있다.

---

## 데이터 처리와 정렬

이 절은 정렬, variant calling, 정제의 전 과정을 기록하는 부분으로, 오믹스 분석을 해 본 사람이라면 익숙한 파이프라인이다. 버전에 따라 좌표와 유전자 주석이 달라지므로 먼저 **reference genome과 annotation 버전**(GRCh37인지 GRCh38인지, GENCODE v38인지 v105인지)을 밝힌다. 이어서 **사용한 알고리즘과 소프트웨어 버전**(BWA-MEM v0.7.17, GATK v4.2.0 등)을 빠짐없이 적고 MAF(minor allele frequency), call rate, Hardy-Weinberg equilibrium p-value 같은 **변이, 유전자 단위의 필터 기준**을 포함한다. GATK Best Practices나 nf-core 파이프라인 문서의 공통 문장을 참고해 본인 분석에 맞게 수정하는 관행은 표준 절차를 표준 방식으로 적는 일이므로 표절에 해당하지 않는다.

```
Reads were aligned to GRCh38 using BWA-MEM v0.7.17. Duplicates were marked and
base quality was recalibrated using GATK v4.2.0. Joint genotyping was performed
following GATK Best Practices. Variants with call rate <90%, MAF <0.01, or
Hardy–Weinberg p < 1×10⁻⁶ were excluded. Variant annotation was conducted using
Ensembl VEP v105 with GENCODE v38.
```

다른 논문에서 비슷한 문장 구조를 참고하되, 여러분의 파이프라인에서 실제로 쓴 버전과 필터 파라미터만 정확히 바꾸어 적는다.

---

## 통계 분석과 모델링

통계 분석 절에는 **분석 단위, 사용된 모델, 공변량, 다중비교 보정 방식, 소프트웨어 버전**을 차례로 적는다. 분석 단위가 variant-level인지, gene-level인지, sample-level인지에 따라 모형이 달라지므로 먼저 단위를 정한다. 이어서 선형 회귀(linear regression), 로지스틱 회귀(logistic regression), 혼합 모델(mixed-effects model) 등 적용한 모델을 밝히고 나이, 성별, ancestry principal components, batch effects 같은 **공변량(covariates)**을 빠짐없이 나열한다. 공변량이 빠지면 reviewer가 교란 요인 통제 여부를 판단할 수 없다. 다중비교 보정은 FDR(False Discovery Rate), Bonferroni correction, permutation 기반 보정 가운데 무엇을 택했는지와 임계값(FDR < 0.05, p < 2.5 × 10⁻⁶)을 적고 R v4.3.0, PLINK v2.0, Python v3.9 같은 소프트웨어 버전을 함께 기재한다. Cross-validation, permutation testing, genomic control λ 같은 모델 검증 절차를 거쳤다면 이 절에 함께 적는다.

```
Association tests were performed using a linear mixed model adjusting for sex,
age, and the first five ancestry principal components. Multiple testing was
controlled using the Benjamini–Hochberg procedure (FDR < 0.05). Statistical
analyses were conducted in R v4.3.0 and PLINK v2.0.
```

이 세 문장 안에 모델 종류(linear mixed model), 공변량(sex, age, 5 PCs), 다중비교 보정(Benjamini–Hochberg, FDR < 0.05), 소프트웨어 버전(R v4.3.0, PLINK v2.0)이 모두 담긴다.

---

## Gene Set Enrichment 분석의 작성 요령

유전자 목록을 만들어 functional enrichment를 수행했다면 gene list 구축 기준부터 보정 방식까지 세부를 빠짐없이 적는다. "유의미한 유전자를 선택했다"고만 쓰지 않고 FDR ≤ 0.05인지, |log2FC| ≥ 1인지 통계 임계값과 필터링 단계를 구체적으로 밝힌다. Ensembl gene ID를 HGNC symbol로 변환한 규칙, 매핑되지 않은(unmapped) 유전자 수, 사용한 annotation 버전도 함께 기록한다. Enrichment 분석 본문에는 다음 다섯 가지 설정을 포함한다.

- 사용한 데이터베이스 (GO, KEGG, Reactome)
- 배경 유전자 집합 (전체 유전체 또는 발현된 유전자만)
- Gene set 크기 제한 (10–2000 genes)
- 다중검정 보정 방식 (FDR, Bonferroni)
- 사용한 패키지와 버전 (gProfiler, enrichR, clusterProfiler)

```
Differentially expressed genes (FDR ≤ 0.05, |log2FC| ≥ 1) were mapped to
Ensembl release 105 using biomaRt. Functional enrichment was tested using
gProfiler (GO Biological Process, 10–2000 genes) with 10,000 permutations
and Benjamini–Hochberg FDR correction.
```

DEG 기준(FDR ≤ 0.05, |log2FC| ≥ 1), ID 매핑(Ensembl 105, biomaRt), 도구와 DB(gProfiler, GO Biological Process), gene set 크기(10–2000), permutation 횟수(10,000), 보정 방식(Benjamini–Hochberg FDR)을 이렇게 한 문단에 묶으면 다른 연구자가 같은 설정으로 재현할 수 있다.

---

## 재현성과 데이터, 코드 가용성

현대 과학 논문에서는 재현성 확보를 위해 데이터와 코드 가용성을 별도 절로 요구하는 저널이 많다. 먼저 Nextflow나 Snakemake 같은 워크플로우 관리 도구의 버전과 Docker, Singularity, conda 같은 **분석 환경**을 기록한다. 원시 데이터를 dbGaP, EGA, GEO 같은 공개 저장소에 기탁했다면 accession number를 적고 개인정보 보호 때문에 공개가 어려운 경우에는 "available upon reasonable request"로 조건을 밝힌다. 분석 코드는 GitHub이나 Zenodo DOI, Figshare 같은 저장소에 올린 뒤 URL이나 DOI를 연결하며 샘플 메타정보와 QC 지표를 담은 Table S1이나 유전자별 통계 결과를 담은 Table S2 같은 **부록 자료(Supplementary Tables)**도 본문에서 정확히 가리킨다.

```
All analyses were executed using Nextflow v22.10 with Singularity container
(sha256:…). Source code and configuration files are archived at Zenodo
(DOI:10.5281/zenodo.xxxxx). Raw and processed data are available through
dbGaP accession phs003245.v1.p1. Sample metadata and QC metrics are
summarized in Table S1.
```

Methods의 일곱 단계 모듈이 어떤 필수 기록 슬롯으로 이어지고 표준 파이프라인 문장 틀에서 파라미터만 어떻게 치환하는지 그림 6-1에서 한눈에 확인할 수 있다.

![연구 설계와 IRB에서 시퀀싱, QC, 정렬, 통계 모형, functional enrichment, 재현성 아카이브까지 이어지는 Methods 7단계 모듈과 표준 파이프라인 파라미터 치환 구조](../assets/figures/ch06_fig01_methods_reproducibility_blueprint_v2.png)

**그림 6-1. Methods 7단계 재현성 모듈과 표준 문장 틀의 파라미터 치환 구조.** (a) 연구 설계와 윤리 승인, 시료 수집과 시퀀싱, 품질관리(QC), 정렬과 variant calling, 통계 분석과 모델링, Gene Set Enrichment, 코드와 데이터 가용성까지 일곱 단계에 걸쳐 기록하는 핵심 항목. (b) GATK Best Practices나 nf-core 같은 표준 파이프라인의 문장 구조를 유지하면서 실제 분석 로그의 버전, 임계값, 기탁 번호 슬롯만 정확히 채워 넣는 작성 방식.

영어 논문의 시제 하나 때문에 난감해지는 경우도 있다. The code is publicly available on GitHub이라고 썼다. 리뷰어가 링크를 눌렀는데 페이지가 없단다. "아, 그건 논문이 출판되면 공개할 건데요." 그랬으면 The code will be made publicly available on GitHub upon publication이라고 적었어야지... 물론 심사 단계부터 코드를 공개하라는 저널이라면 그때 공개해야 한다. 나는 학생들에게 링크를 보낼 때 본인 계정에서 로그아웃한 뒤에 한번 열어 보라고 권한다. 본인이 만든 비공개 저장소이니 본인한테는 당연히 보인다.

---

## Methods를 쓸 때의 마음가짐

Methods는 여러분이 한 일을 정직하게 기록해 **다른 연구자가 똑같이 따라 할 수 있도록** 돕는 공간이다. GATK Best Practices나 DESeq2 workflow 같은 표준 파이프라인 문서와 선행 논문의 문장 구조를 참고하되 실제 파라미터와 버전 정보만 정확히 기록한다. Methods를 쓰다가 "이 부분을 어떻게 했더라?"라는 생각이 든다면 기억에 의존하지 말고 실험 노트와 분석 로그를 열어 실제로 실행한 명령어, 파라미터, 버전을 확인한다. Methods가 탄탄하게 잡혀 있으면 Results에서는 정리된 절차의 결과만 보고하고 Discussion에서는 그 의미를 해석하면 되므로 나머지 섹션을 쓰는 일도 훨씬 수월해진다. 같은 연구실에서는 비슷한 분석을 반복하는 경우가 많으므로 첫 논문의 Methods를 한 번 제대로 정리해 두면 다음 논문을 쓸 때도 훌륭한 템플릿으로 계속 재사용할 수 있다.
