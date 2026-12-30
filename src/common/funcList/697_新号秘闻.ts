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
	config = [{
		desc: '',
		config: [{
			name: 'next_scheme',
			desc: '下一个方案',
			type: 'scheme',
			default: '__停止脚本__',
		}]
	}];
	operator: IFuncOperatorOrigin[] = [{
		// 0 挑战按钮（通用）
		desc: [1280, 720,
			[
				[right, 1011, 595, 0xe3d7c2],
				[right, 1012, 668, 0xe7dac3],
				[right, 964, 591, 0x543825],
				[right, 1149, 585, 0x5b3d2d],
				[right, 1188, 588, 0xe2d5c1],
				[right, 1153, 679, 0x392418],
			]
		],
		oper: [
			[center, 1280, 720, 1148, 602, 1235, 663, 1000],
		]
	}, { // 1 御灵
		desc: [1280, 720,
			[
				[right, 1059, 583, 0x5d402e],
				[right, 1095, 592, 0xe1d6c0],
				[right, 1140, 586, 0x553b2c],
				[right, 1056, 673, 0x392318],
				[right, 1100, 676, 0xe3d9c2],
			]
		],
		oper: [
			[center, 1280, 720, 1055, 595, 1143, 669, 1000],
		]
	}, { // 2 普通秘闻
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
	}, { // 3 秘闻对话：部分秘闻点击右下角挑战后出现，识别到后每隔1秒随机点击给定区域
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
	},];
	operatorFunc(thisScript: Script, thisOperator: IFuncOperator[]): boolean {
		const thisconf = thisScript.scheme.config['697'];
		// 秘闻对话：部分秘闻点击挑战后出现，识别到后每隔1秒随机点击给定区域
		if (thisScript.oper({
			id: 697,
			name: '新号秘闻_对话',
			operator: [thisOperator[3]],
		})) {
			return true;
		}
		let curCnt = 0;
		const maxCount = 3;
		while (thisScript.oper({
			id: 697,
			name: '新号秘闻_挑战',
			operator: [thisOperator[0], thisOperator[1], thisOperator[2]]
		}, 0)) {
			curCnt++;
			thisScript.keepScreen(false);
			if (curCnt >= maxCount) {
				thisScript.myToast(`连续执行${maxCount}次挑战后未开始，脚本自动停止`);
				thisScript.rerun(thisconf.next_scheme);
				sleep(2000);
				return false;
			}
		}
		if (curCnt) {
			return true;
		}
		return false;
	}
}

export default new Func697();
