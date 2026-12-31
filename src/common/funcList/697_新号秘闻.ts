import { Script } from '@/system/script';
import { IFuncOrigin, IFuncOperatorOrigin, IFuncOperator } from '@/interface/IFunc';
// const normal = -1; //定义常量
// const left = 0;
const center = 1;
const right = 2;

export class Func697 implements IFuncOrigin {
	id = 697;
	name = '新号秘闻';
	desc = '新号秘闻：点击右下角挑战，部分秘闻出现对话时每隔0.2秒随机点击对话区域';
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
	}, { // 1 秘闻对话：部分秘闻点击右下角挑战后出现，识别到后每隔0.2秒随机点击给定区域
		desc: [1280, 720,
			[
				[center, 414, 56, 0x302f34],
				[center, 634, 27, 0x36353c],
				[right, 920, 60, 0x29282e],
				[center, 494, 706, 0x000000],
				[right, 731, 707, 0x000000],
				[right, 1178, 119, 0x9f918f],
				[right, 1177, 216, 0x522f17],
			]
		],
		oper: [
			[center, 1280, 720, 713, 209, 1086, 485, 200],
		]
	}, { // 2 战斗后对话：战斗完后出现，识别到后每隔0.2秒随机点击给定区域
		desc: [1280, 720,
			[
				[center, 441, 605, 0x000000],
				[center, 548, 604, 0x000101],
				[right, 740, 605, 0x010101],
				[center, 488, 708, 0x010101],
				[right, 815, 713, 0x000101],
			]
		],
		oper: [
			[center, 1280, 720, 718, 262, 1142, 536, 200],
		]
	}, { // 3 虫师战斗结束后对话：虫师战斗结束后出现，识别到后每隔0.2秒随机点击给定区域
		desc: [1280, 720,
			[
				[center, 494, 706, 0x010101],
				[right, 844, 706, 0x010101],
				[center, 566, 548, 0x1d2b2c],
				[right, 678, 562, 0x121d1f],
				[center, 615, 568, 0x1e2e2f],
			]
		],
		oper: [
			[center, 1280, 720, 718, 262, 1142, 536, 200],
		]
	}, { // 4 小白教程：进入挑战后出现的小白教程，识别到后每隔0.2秒随机点击给定区域
		desc: [1280, 720,
			[
				[center, 352, 217, 0x9d804a],
				[right, 920, 217, 0xa0844e],
				[right, 893, 438, 0xa68853],
				[center, 391, 437, 0xa78954],
				[center, 617, 223, 0x4b3728],
				[center, 601, 446, 0x473227],
			]
		],
		oper: [
			[center, 1280, 720, 711, 233, 1084, 518, 200],
		]
	},];
	operatorFunc(thisScript: Script, thisOperator: IFuncOperator[]): boolean {
		// 秘闻对话：部分秘闻点击挑战后出现，识别到后每隔0.2秒随机点击给定区域
		if (thisScript.oper({
			id: 697,
			name: '新号秘闻_对话',
			operator: [thisOperator[1]],
		})) {
			return true;
		}
		// 战斗后对话：战斗完后出现，识别到后每隔0.2秒随机点击给定区域
		if (thisScript.oper({
			id: 697,
			name: '新号秘闻_战斗后对话',
			operator: [thisOperator[2]],
		})) {
			return true;
		}
		// 虫师战斗结束后对话：虫师战斗结束后出现，识别到后每隔0.2秒随机点击给定区域
		if (thisScript.oper({
			id: 697,
			name: '新号秘闻_虫师战斗后对话',
			operator: [thisOperator[3]],
		})) {
			return true;
		}
		// 小白教程：进入挑战后出现的小白教程，识别到后每隔0.2秒随机点击给定区域
		if (thisScript.oper({
			id: 697,
			name: '新号秘闻_小白教程',
			operator: [thisOperator[4]],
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
