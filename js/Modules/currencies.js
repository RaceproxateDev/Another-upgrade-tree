const CURRENCIES = {
    points: {
        calcMult() {
            let mult = new OmegaNum(0);
            if (POINT_TREE_UPGS[1].isMax()) mult = mult.add(POINT_TREE_UPGS[1].effect());
            if (POINT_TREE_UPGS[2].isMax()) mult = mult.times(POINT_TREE_UPGS[2].effect());
            mult = mult.times(POINT_TREE_UPGS[3].effect())

            return mult;
        }
    }
}