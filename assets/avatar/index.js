import accBallcap from './acc_ballcap.svg';
import accEarbuds from './acc_earbuds.svg';
import accEarings from './acc_earings.svg';
import accHeadset from './acc_headset.svg';
import accNametag from './acc_nametag.svg';
import accNone from './acc_none.svg';
import hairDefaultBlonde from './hair_default-blonde.svg';
import hairDefaultBrown from './hair_default-brown.svg';
import hairLong1Black from './hair_long1-black.svg';
import hairLong1Blonde from './hair_long1-blonde.svg';
import hairLong1Brown from './hair_long1-brown.svg';
import hairLong2Black from './hair_long2-black.svg';
import hairLong2Blonde from './hair_long2-blonde.svg';
import hairLong2Brown from './hair_long2-brown.svg';
import hairLong3Black from './hair_long3-black.svg';
import hairLong3Blonde from './hair_long3-blonde.svg';
import hairLong3Brown from './hair_long3-brown.svg';
import hairNoneBlack from './hair_none-black.svg';
import hairShort1Black from './hair_short1-black.svg';
import hairShort1Blonde from './hair_short1-blonde.svg';
import hairShort1Brown from './hair_short1-brown.svg';
import hairShort2Black from './hair_short2-black.svg';
import hairShort2Blonde from './hair_short2-blonde.svg';
import hairShort2Brown from './hair_short2-brown.svg';
import hairShort3Black from './hair_short3-black.svg';
import hairShort3Blonde from './hair_short3-blonde.svg';
import hairShort3Brown from './hair_short3-brown.svg';
import tone100 from './tone_100.svg';
import tone200 from './tone_200.svg';
import tone300 from './tone_300.svg';
import tone400 from './tone_400.svg';
import collarBasic from './collar_basic.svg';
import dressFormal from './dress_formal.svg';
import hoodie from './hoodie.svg';
import jacketLeather from './jacket_leather.svg';
import knitLayered from './knit_layered.svg';
import knitVest from './knit_vest.svg';
import tshirtBasic from './tshirt_basic.svg';
import tshirtPrinted from './tshirt_printed.svg';
import previewAccBallcap from './previews/preview_acc_ballcap.svg';
import previewAccEarbuds from './previews/preview_acc_earbuds.svg';
import previewAccEarings from './previews/preview_acc_earings.svg';
import previewAccHeadset from './previews/preview_acc_headset.svg';
import previewAccNametag from './previews/preview_acc_nametag.svg';
import previewAccNone from './previews/preview_acc_none.svg';
import previewCollarBasic from './previews/preview_collar_basic.svg';
import previewColorBlack from './previews/preview_color_black.svg';
import previewColorBlonde from './previews/preview_color_blonde.svg';
import previewColorBrown from './previews/preview_color_brown.svg';
import previewDressFormal from './previews/preview_dress_formal.svg';
import previewHairDefault from './previews/preview_hair_default.svg';
import previewHairLong1 from './previews/preview_hair_long1.svg';
import previewHairLong2 from './previews/preview_hair_long2.svg';
import previewHairLong3 from './previews/preview_hair_long3.svg';
import previewHairShort1 from './previews/preview_hair_short1.svg';
import previewHairShort2 from './previews/preview_hair_short2.svg';
import previewHairShort3 from './previews/preview_hair_short3.svg';
import previewHoodie from './previews/preview_hoodie.svg';
import previewJacketLeather from './previews/preview_jacket_leather.svg';
import previewKnitLayered from './previews/preview_knit_layered.svg';
import previewKnitVest from './previews/preview_knit_vest.svg';
import previewTone100 from './previews/preview_tone_100.svg';
import previewTone200 from './previews/preview_tone_200.svg';
import previewTone300 from './previews/preview_tone_300.svg';
import previewTone400 from './previews/preview_tone_400.svg';
import previewTshirtBasic from './previews/preview_tshirt_basic.svg';
import previewTshirtPrinted from './previews/preview_tshirt_printed.svg';

const hair = {
  none: {
    black: hairNoneBlack,
    blonde: hairDefaultBlonde,
    brown: hairDefaultBrown,
  },
  long1: {
    black: hairLong1Black,
    blonde: hairLong1Blonde,
    brown: hairLong1Brown,
  },
  long2: {
    black: hairLong2Black,
    blonde: hairLong2Blonde,
    brown: hairLong2Brown,
  },
  long3: {
    black: hairLong3Black,
    blonde: hairLong3Blonde,
    brown: hairLong3Brown,
  },
  short1: {
    black: hairShort1Black,
    blonde: hairShort1Blonde,
    brown: hairShort1Brown,
  },
  short2: {
    black: hairShort2Black,
    blonde: hairShort2Blonde,
    brown: hairShort2Brown,
  },
  short3: {
    black: hairShort3Black,
    blonde: hairShort3Blonde,
    brown: hairShort3Brown,
  },
};

const accessories = {
  ballcap: accBallcap,
  earbuds: accEarbuds,
  earings: accEarings,
  headset: accHeadset,
  nametag: accNametag,
  none: accNone,
};

const skin = {
  tone100: tone100,
  tone200: tone200,
  tone300: tone300,
  tone400: tone400,
};

const clothes = {
  collarBasic: collarBasic,
  dressFormal: dressFormal,
  hoodie: hoodie,
  jacketLeather: jacketLeather,
  knitLayered: knitLayered,
  knitVest: knitVest,
  tshirtBasic: tshirtBasic,
  tshirtPrinted: tshirtPrinted,
};

export const PreviewAvatarImages = {
  hairType: {
    none: previewHairDefault,
    long1: previewHairLong1,
    long2: previewHairLong2,
    long3: previewHairLong3,
    short1: previewHairShort1,
    short2: previewHairShort2,
    short3: previewHairShort3,
  },
  hairColor: {
    blonde: previewColorBlonde,
    brown: previewColorBrown,
    black: previewColorBlack,
  },
  clothes: {
    collarBasic: previewCollarBasic,
    dressFormal: previewDressFormal,
    hoodie: previewHoodie,
    jacketLeather: previewJacketLeather,
    knitLayered: previewKnitLayered,
    knitVest: previewKnitVest,
    tshirtBasic: previewTshirtBasic,
    tshirtPrinted: previewTshirtPrinted,
  },
  accessories: {
    ballcap: previewAccBallcap,
    earbuds: previewAccEarbuds,
    earings: previewAccEarings,
    headset: previewAccHeadset,
    nametag: previewAccNametag,
    none: previewAccNone,
  },
  skin: {
    tone100: previewTone100,
    tone200: previewTone200,
    tone300: previewTone300,
    tone400: previewTone400,
  },
};

export const AvatarImages = {
  hair,
  accessories,
  skin,
  clothes,
};

export const AvatarImageLabels = {
  hairType: {
    none: '머리 없음',
    long1: '긴 머리 1',
    long2: '긴 머리 2',
    long3: '긴 머리 3',
    short1: '짧은 머리 1',
    short2: '짧은 머리 2',
    short3: '짧은 머리 3',
  },
  hairColor: {
    black: '검정',
    blonde: '금발',
    brown: '갈색',
  },
  accessories: {
    ballcap: '모자',
    earbuds: '이어폰',
    earings: '귀걸이',
    headset: '헤드셋',
    nametag: '이름표',
    none: '액세서리 없음',
  },
  skin: {
    tone100: '톤 100',
    tone200: '톤 200',
    tone300: '톤 300',
    tone400: '톤 400',
  },
  clothes: {
    collarBasic: '기본 카라티',
    dressFormal: '검은 드레스',
    hoodie: '후드티',
    jacketLeather: '가죽 재킷',
    knitLayered: '니트 가디건',
    knitVest: '니트 조끼',
    tshirtBasic: '기본 티셔츠',
    tshirtPrinted: '프린트 티셔츠',
  },
};
