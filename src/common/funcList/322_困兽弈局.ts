import { IFuncOrigin, IFuncOperatorOrigin, IFuncOperator } from '@/interface/IFunc';
import { Script } from '@/system/script';
// const normal = -1; //定义常量
const left = 0;
const center = 1;
const right = 2;

export class Func322 implements IFuncOrigin {
	id = 322;
	name = '困兽弈局';
	desc = '困兽弈局活动：主界面开始对弈、押注页返回、退出确认、奖励弹窗、结算页关闭';
	config = [{
		desc: '轮数配置',
		config: [{
			name: 'overTimes',
			desc: '完成多少轮后切换方案，0表示一直刷',
			type: 'integer',
			default: '0',
		}, {
			name: 'next_scheme',
			desc: '达标后切换到的方案',
			type: 'scheme',
			default: '返回庭院',
		}],
	}];
	operator: IFuncOperatorOrigin[] = [{ // 0 活动主界面_开始对弈（点击右下"开始×15"）
		desc: [1280, 720,
			[
				[left, 57, 351, 0xfffcf1],
				[left, 52, 428, 0xefecc3],
				[left, 64, 521, 0xf8f5dd],
				[left, 77, 671, 0x86693a],
				[right, 898, 27, 0xa79c86],
			]
		],
		oper: [
			[center, 1280, 720, 1133, 585, 1223, 677, 1000],
		]
	}, { // 1 押注页_退出（点击左上角返回箭头）
		desc: [1280, 720,
			[
				[center, 541, 26, 0x62252f],
				[right, 757, 24, 0x561820],
				[right, 653, 17, 0xfff5cd],
				[right, 958, 25, 0xa89c86],
				[right, 1161, 48, 0xd1a87c],
			]
		],
		oper: [
			[center, 1280, 720, 14, 10, 62, 52, 1000],
		]
	}, { // 2 退出确认弹窗_确定（点击右侧"确定"）
		desc: [1280, 720,
			[
				[center, 453, 218, 0x423127],
				[right, 812, 218, 0x423127],
				[center, 434, 499, 0x403127],
				[right, 808, 498, 0x423429],
				[center, 477, 440, 0xdc654c],
				[center, 573, 438, 0xdb644b],
				[right, 706, 438, 0xe9b05e],
				[right, 800, 439, 0xe9b05e],
			]
		],
		oper: [
			[center, 1280, 720, 664, 411, 838, 466, 1000],
		]
	}, { // 3 游戏结束_获得奖励弹窗_关闭（点击右侧区域）
		desc: [1280, 720,
			[
				[center, 554, 246, 0xf1d984],
				[center, 592, 241, 0xf1d984],
				[right, 661, 253, 0xf1d984],
				[right, 738, 237, 0xf1d984],
			]
		],
		oper: [
			[center, 1280, 720, 971, 185, 1191, 539, 1000],
		]
	}, { // 4 结算页_关闭（点击右上角X）
		desc: [1280, 720,
			[
				[center, 502, 102, 0x4c1e34],
				[right, 1066, 105, 0x552537],
				[right, 1040, 636, 0xc6a77c],
				[right, 1010, 648, 0xb79871],
				[right, 716, 81, 0xffe382],
				[right, 830, 78, 0xffe382],
			]
		],
		oper: [
			[center, 1280, 720, 1169, 76, 1222, 118, 1000],
		]
	}];
	operatorFunc(thisScript: Script, thisOperator: IFuncOperator[]): boolean {
		// 关闭结算页 = 一轮完成，在此计次（op4 命中即点右上角X关闭）
		if (thisScript.oper({
			id: 322,
			name: '困兽弈局_结算页',
			operator: [thisOperator[4]]
		})) {
			const thisconf = thisScript.scheme.config['322'] || {};
			const overTimes = Math.floor(Number(thisconf.overTimes) || 0);
			const curRound = (thisScript.global.kunjueRound || 0) + 1;
			thisScript.global.kunjueRound = curRound;
			if (overTimes > 0 && curRound >= overTimes) {
				thisScript.myToast(`困兽弈局已完成${curRound}轮，切换方案`);
				thisScript.global.kunjueRound = 0;
				thisScript.rerun(thisconf.next_scheme || '返回庭院');
				sleep(3000);
				return true;
			}
			if (overTimes > 0) {
				thisScript.myToast(`困兽弈局已完成${curRound}轮，还剩${overTimes - curRound}轮`);
			}
			return true;
		}
		if (thisScript.oper({
			id: 322,
			name: '困兽弈局',
			operator: [
				thisOperator[0], thisOperator[1], thisOperator[2], thisOperator[3],
			]
		})) {
			return true;
		}
	}
}
