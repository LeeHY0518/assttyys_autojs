import { Script } from '@/system/script';
import { IFuncOrigin, IFuncOperatorOrigin, IFuncOperator } from '@/interface/IFunc';
// const normal = -1; //定义常量
// const left = 0;
const center = 1;
const right = 2;

export class Func697 implements IFuncOrigin {
	id = 697;
	name = '新号秘闻';
	desc = '新号秘闻：点击右下角挑战，部分秘闻出现对话时每隔1秒随机点击对话区域';
	operator: IFuncOperatorOrigin[] = [{
		// 0 普通秘闻
		desc: [1280, 720,
			[
				[right, 1056, 566, 0x533522],
				[right, 1144, 564, 0x59392a],
				[right, 1064, 606, 0xe3d7c2],
				[right, 1142, 605, 0xe5d9c4],
				[right, 1059, 651, 0x392418],
			]
		],
		oper: [
			[center, 1280, 720, 1052, 568, 1153, 648, 1000],
		]
	}, { // 1 秘闻对话：部分秘闻点击右下角挑战后出现，识别到后每隔1秒随机点击给定区域
		desc: [1280, 720,
			[
				[center, 331, 62, 0x29282e],
				[center, 636, 26, 0x38373e],
				[right, 935, 62, 0x2a292f],
				[right, 1177, 196, 0xaaa391],
				[right, 1177, 218, 0x522f17],
				[right, 1177, 239, 0x8c795f],
				[right, 1178, 119, 0x9f918f],
				[center, 449, 707, 0x000000],
				[right, 963, 706, 0x000000],
			]
		],
		oper: [
			[center, 1280, 720, 713, 209, 1086, 485, 1000],
		]
	}, { // 2 战斗后对话：战斗完后出现，识别到后每隔1秒随机点击给定区域
		desc: [1280, 720,
			[
				[right, 683, 538, 0x241f20],
				[center, 561, 568, 0x1c1a19],
				[center, 623, 558, 0x161515],
				[center, 492, 700, 0x010101],
				[right, 739, 702, 0x000000],
			]
		],
		oper: [
			[center, 1280, 720, 744, 212, 1186, 549, 1000],
		]
	},];
	operatorFunc(thisScript: Script, thisOperator: IFuncOperator[]): boolean {
		// 秘闻对话：部分秘闻点击挑战后出现，识别到后每隔1秒随机点击给定区域
		if (thisScript.oper({
			id: 697,
			name: '新号秘闻_对话',
			operator: [thisOperator[1]],
		})) {
			return true;
		}
		// 战斗后对话：战斗完后出现，识别到后每隔1秒随机点击给定区域
		if (thisScript.oper({
			id: 697,
			name: '新号秘闻_战斗后对话',
			operator: [thisOperator[2]],
		})) {
			return true;
		}
		if (thisScript.oper({
			id: 697,
			name: '新号秘闻_挑战',
			operator: [thisOperator[0]]
		})) {
			thisScript.keepScreen(false);
			return true;
		}
		return false;
	}
}

export default new Func697();
